import { getSupabaseAdmin } from "../../database/client.js";
import { studyPlanRepository, StudyPlanRecord, StudyPlanItemRecord } from "./studyPlanRepository.js";
import { contentService } from "../content/contentService.js";

export interface FormattedPlanDto {
  planId: string;
  algorithmVersion: string;
  blueprintVersion: string;
  generatedAt: string;
  days: Array<{
    dayIndex: number;
    date: string;
    items: Array<{
      id: string;
      topicId: string | null;
      title: string;
      estimatedMinutes: number;
      priority: "high" | "medium" | "low";
      reasonCodes: string[];
      evidence: Record<string, any>;
      completed: boolean;
    }>;
  }>;
}

export class StudyPlanService {
  async getOrCreatePlan(studentId: string, forceRefresh = false): Promise<FormattedPlanDto> {
    if (!forceRefresh) {
      try {
        const existing = await studyPlanRepository.findLatestPlanByStudentId(studentId);
        if (existing) {
          return this.formatPlanDto(existing.plan, existing.items);
        }
      } catch { }
    }

    // 1. Fetch active blueprint
    const bp = await contentService.getActiveBlueprint();

    // 2. Aggregate student attempts by topic
    const supabase = getSupabaseAdmin();
    let topicMetricsMap = new Map<string, { attempts: number; correct: number; totalElapsedSec: number; slowCount: number }>();

    try {
      const { data: attempts } = await supabase
        .from("attempts")
        .select(`
          is_correct,
          elapsed_sec,
          elapsed_ms,
          questions (
            topic_id
          )
        `)
        .eq("student_id", studentId);

      if (attempts && attempts.length > 0) {
        for (const a of attempts) {
          const topicId = (a.questions as any)?.topic_id;
          if (!topicId) continue;

          const current = topicMetricsMap.get(topicId) || { attempts: 0, correct: 0, totalElapsedSec: 0, slowCount: 0 };
          const sec = a.elapsed_sec || Math.round((a.elapsed_ms || 35000) / 1000);
          current.attempts += 1;
          if (a.is_correct) current.correct += 1;
          current.totalElapsedSec += sec;
          if (sec > 60) current.slowCount += 1;
          topicMetricsMap.set(topicId, current);
        }
      }
    } catch { }

    // 3. Score every topic across all competencies
    const scoredTopics: Array<{
      topicId: string;
      title: string;
      competencyWeightage: number;
      priorityScore: number;
      priority: "high" | "medium" | "low";
      reasonCodes: string[];
      evidence: Record<string, any>;
      estimatedMinutes: number;
    }> = [];

    for (const comp of bp.competencies) {
      for (const topic of comp.topics) {
        const metrics = topicMetricsMap.get(topic.id);
        const attempts = metrics?.attempts || 0;
        const accuracy = attempts > 0 ? metrics!.correct / attempts : 0.6; // neutral prior
        const avgSec = attempts > 0 ? Math.round(metrics!.totalElapsedSec / attempts) : 45;
        const slowShare = attempts > 0 ? metrics!.slowCount / attempts : 0.2;
        const sampleConfidence = attempts >= 5 ? "high" : attempts >= 2 ? "medium" : "low";

        // Priority calculation
        const weaknessComp = (1 - accuracy) * 45;
        const paceRiskComp = slowShare * 25;
        const weightComp = (comp.weightage / 15) * 20;
        const sampleAdjustment = sampleConfidence === "low" ? 10 : 0;
        const priorityScore = Math.round(weaknessComp + paceRiskComp + weightComp + sampleAdjustment);

        const reasonCodes: string[] = [];
        if (accuracy < 0.6) reasonCodes.push("LOW_ACCURACY");
        if (avgSec > 60 || slowShare > 0.4) reasonCodes.push("SLOW_PACE");
        if (comp.weightage >= 10) reasonCodes.push("HIGH_BLUEPRINT_WEIGHT");
        if (sampleConfidence === "low") reasonCodes.push("LOW_SAMPLE_CONFIDENCE");
        if (reasonCodes.length === 0) reasonCodes.push("GENERAL_REVISION");

        scoredTopics.push({
          topicId: topic.id,
          title: `Master ${topic.title} Core Principles`,
          competencyWeightage: comp.weightage,
          priorityScore,
          priority: priorityScore > 60 ? "high" : priorityScore > 40 ? "medium" : "low",
          reasonCodes,
          evidence: {
            attempts,
            accuracy: Math.round(accuracy * 100) / 100,
            medianElapsedSeconds: avgSec,
            sampleConfidence,
            competencyWeightage: comp.weightage,
          },
          estimatedMinutes: priorityScore > 60 ? 30 : priorityScore > 40 ? 25 : 20,
        });
      }
    }

    // 4. Sort by priority score descending and pick top 7 for 7 days
    scoredTopics.sort((a, b) => b.priorityScore - a.priorityScore);
    const selected = scoredTopics.slice(0, 7);

    const planItems = selected.map((t, index) => ({
      day_index: index + 1,
      topic_id: t.topicId,
      title: t.title,
      estimated_minutes: t.estimatedMinutes,
      priority: t.priority,
      reason_codes: t.reasonCodes,
      evidence: t.evidence,
    }));

    const isBpUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(bp.id);
    try {
      const created = await studyPlanRepository.createPlan(
        studentId,
        "planner-v1-deterministic",
        isBpUuid ? bp.id : null,
        planItems
      );
      return this.formatPlanDto(created.plan, created.items);
    } catch {
      // In-memory fallback if DB table not yet migrated
      const fallbackPlan: StudyPlanRecord = {
        id: `plan-${Date.now()}`,
        student_id: studentId,
        algorithm_version: "planner-v1-deterministic",
        blueprint_version_id: bp.id,
        generated_at: new Date().toISOString(),
      };
      const fallbackItems: StudyPlanItemRecord[] = planItems.map((pi, idx) => ({
        ...pi,
        id: `item-${idx + 1}`,
        plan_id: fallbackPlan.id,
        completed: false,
      }));
      return this.formatPlanDto(fallbackPlan, fallbackItems);
    }
  }

  async markItemCompleted(itemId: string, completed: boolean): Promise<StudyPlanItemRecord> {
    return studyPlanRepository.updateItemStatus(itemId, completed);
  }

  private formatPlanDto(plan: StudyPlanRecord, items: StudyPlanItemRecord[]): FormattedPlanDto {
    const startDate = new Date(plan.generated_at);
    const dayMap = new Map<number, StudyPlanItemRecord[]>();

    for (const item of items) {
      const list = dayMap.get(item.day_index) || [];
      list.push(item);
      dayMap.set(item.day_index, list);
    }

    const days: FormattedPlanDto["days"] = [];
    for (let day = 1; day <= 7; day++) {
      const dayDate = new Date(startDate);
      dayDate.setDate(dayDate.getDate() + (day - 1));

      const dayItems = dayMap.get(day) || [];
      days.push({
        dayIndex: day,
        date: dayDate.toISOString().split("T")[0],
        items: dayItems.map((item) => ({
          id: item.id,
          topicId: item.topic_id,
          title: item.title,
          estimatedMinutes: item.estimated_minutes,
          priority: item.priority,
          reasonCodes: item.reason_codes,
          evidence: item.evidence,
          completed: item.completed,
        })),
      });
    }

    return {
      planId: plan.id,
      algorithmVersion: plan.algorithm_version,
      blueprintVersion: plan.blueprint_version_id || "hec-nsct-2026-01",
      generatedAt: plan.generated_at,
      days,
    };
  }
}

export const studyPlanService = new StudyPlanService();
