import { getSupabaseAdmin } from "../../database/client.js";
import { contentService } from "../content/contentService.js";

export interface TopicAnalyticsDto {
  topicId: string;
  topicTitle: string;
  competencyCode: string;
  competencyTitle: string;
  weightage: number;
  totalAttempts: number;
  correctAttempts: number;
  accuracy: number;
  medianElapsedSeconds: number;
  slowPaceCount: number;
  sampleConfidence: "high" | "medium" | "low";
}

export class AnalyticsService {
  async getTopicAnalytics(studentId: string): Promise<TopicAnalyticsDto[]> {
    const bp = await contentService.getActiveBlueprint();
    const supabase = getSupabaseAdmin();

    const topicMap = new Map<string, { attempts: number; correct: number; totalSec: number; slowCount: number }>();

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

          const current = topicMap.get(topicId) || { attempts: 0, correct: 0, totalSec: 0, slowCount: 0 };
          const sec = a.elapsed_sec || Math.round((a.elapsed_ms || 35000) / 1000);
          current.attempts += 1;
          if (a.is_correct) current.correct += 1;
          current.totalSec += sec;
          if (sec > 60) current.slowCount += 1;
          topicMap.set(topicId, current);
        }
      }
    } catch {}

    const result: TopicAnalyticsDto[] = [];

    for (const comp of bp.competencies) {
      for (const topic of comp.topics) {
        const stats = topicMap.get(topic.id);
        const attempts = stats?.attempts || 0;
        const correct = stats?.correct || 0;
        const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : 70; // baseline
        const avgSec = attempts > 0 ? Math.round(stats!.totalSec / attempts) : 40;
        const slowCount = stats?.slowCount || 0;
        const sampleConfidence: "high" | "medium" | "low" =
          attempts >= 5 ? "high" : attempts >= 2 ? "medium" : "low";

        result.push({
          topicId: topic.id,
          topicTitle: topic.title,
          competencyCode: comp.code,
          competencyTitle: comp.title,
          weightage: comp.weightage,
          totalAttempts: attempts,
          correctAttempts: correct,
          accuracy,
          medianElapsedSeconds: avgSec,
          slowPaceCount: slowCount,
          sampleConfidence,
        });
      }
    }

    return result;
  }
}

export const analyticsService = new AnalyticsService();
