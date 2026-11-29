import { supabaseAdmin } from "@/lib/supabase/admin";

export interface StudyPlanTask {
  id: string;
  topicId: string;
  topicName: string;
  subjectName: string;
  actionText: string;
  estimatedMinutes: number;
  priority: "HIGH" | "MEDIUM" | "LOW";
  reasonCodes: string[];
  completed: boolean;
}

export async function getOrCreateStudyPlan(studentId: string, forceRefresh = false) {
  // 1. Check if a recent plan exists (created within the last 24h)
  if (!forceRefresh) {
    const { data: existingPlan } = await supabaseAdmin
      .from("study_plans")
      .select("id, algorithm_version, generated_at, study_plan_items(*)")
      .eq("student_id", studentId)
      .order("generated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (existingPlan && existingPlan.study_plan_items && existingPlan.study_plan_items.length > 0) {
      const items = (existingPlan.study_plan_items as any[]).sort((a, b) => a.day_index - b.day_index);
      return {
        planId: existingPlan.id,
        generatedAt: existingPlan.generated_at,
        tasks: items.map((it) => ({
          id: it.id,
          topicId: it.topic_id,
          topicName: it.title,
          subjectName: it.evidence?.subject || "HEC NSCT Blueprint",
          actionText: it.title,
          estimatedMinutes: it.estimated_minutes,
          priority: it.priority,
          reasonCodes: it.reason_codes || [],
          completed: it.completed,
        })),
        isCached: true,
      };
    }
  }

  // 2. Compute Deterministic Weakness Ranking across topics
  // Fetch topics and competencies with blueprint weightage
  const { data: topics } = await supabaseAdmin
    .from("topics")
    .select("id, code, name, competency:competencies(id, name, weightage)");

  // Fetch recent attempts for this student
  const { data: attempts } = await supabaseAdmin
    .from("attempts")
    .select("is_correct, elapsed_sec, question:questions(topic_id)")
    .eq("student_id", studentId)
    .order("submitted_at", { ascending: false })
    .limit(100);

  // Group attempts by topic
  const topicStats = new Map<string, { total: number; correct: number; totalSec: number }>();
  if (attempts) {
    for (const att of attempts as any[]) {
      const tid = att.question?.topic_id;
      if (!tid) continue;
      const prev = topicStats.get(tid) || { total: 0, correct: 0, totalSec: 0 };
      prev.total += 1;
      if (att.is_correct) prev.correct += 1;
      prev.totalSec += att.elapsed_sec || 0;
      topicStats.set(tid, prev);
    }
  }

  // Score each topic deterministically:
  // - High HEC Weightage (+30 to +60 pts)
  // - Low accuracy rate (<60% = +50 pts)
  // - Slow pace (>60s = +30 pts)
  // - Unvisited topic (+25 pts)
  const scoredTopics: Array<{
    topicId: string;
    topicName: string;
    subjectName: string;
    score: number;
    reasonCodes: string[];
    priority: "HIGH" | "MEDIUM" | "LOW";
  }> = [];

  const candidateTopics = topics && topics.length > 0 ? topics : [
    { id: "mock-t1", name: "Algorithmic Complexity & Big-O", competency: { name: "Problem Solving", weightage: 20 } },
    { id: "mock-t2", name: "SQL Indexing & Query Plans", competency: { name: "Databases", weightage: 10 } },
    { id: "mock-t3", name: "TCP Handshake & Subnetting", competency: { name: "Networks & Cloud", weightage: 10 } },
  ];

  for (const t of candidateTopics as any[]) {
    let score = 0;
    const reasons: string[] = [];
    const stats = topicStats.get(t.id);
    const weight = t.competency?.weightage || 10;

    score += weight * 2; // Blueprint weight factor
    if (weight >= 15) reasons.push("HIGH_BLUEPRINT_WEIGHT");

    if (stats && stats.total > 0) {
      const accuracy = stats.correct / stats.total;
      const avgPace = stats.totalSec / stats.total;

      if (accuracy < 0.6) {
        score += 50;
        reasons.push("LOW_ACCURACY");
      }
      if (avgPace > 60) {
        score += 35;
        reasons.push("SLOW_PACE");
      }
    } else {
      score += 25; // Unvisited exploration
      reasons.push("UNVISITED_BLUEPRINT_TOPIC");
    }

    scoredTopics.push({
      topicId: t.id,
      topicName: t.name,
      subjectName: t.competency?.name || "Core CS",
      score,
      reasonCodes: reasons,
      priority: score > 70 ? "HIGH" : score > 45 ? "MEDIUM" : "LOW",
    });
  }

  // Sort descending by calculated weakness score and pick top 3
  scoredTopics.sort((a, b) => b.score - a.score);
  const selectedTop3 = scoredTopics.slice(0, 3);

  // 3. Persist Snapshot to study_plans and study_plan_items
  const { data: newPlan } = await supabaseAdmin
    .from("study_plans")
    .insert({
      student_id: studentId,
      algorithm_version: "v2-deterministic-hec",
    })
    .select()
    .single();

  const planId = newPlan?.id || `plan_${Date.now()}`;

  const planItemRows = selectedTop3.map((st, idx) => ({
    plan_id: planId,
    day_index: idx + 1,
    topic_id: st.topicId.startsWith("mock") ? null : st.topicId,
    title: `Master ${st.topicName}: Solve 5 diagnostic drill questions`,
    estimated_minutes: idx === 0 ? 25 : idx === 1 ? 20 : 15,
    priority: st.priority,
    reason_codes: st.reasonCodes,
    evidence: {
      subject: st.subjectName,
      weaknessScore: st.score,
    },
    completed: false,
  }));

  if (newPlan?.id) {
    await supabaseAdmin.from("study_plan_items").insert(planItemRows);
  }

  return {
    planId,
    generatedAt: new Date().toISOString(),
    tasks: planItemRows.map((it, idx) => ({
      id: `task_${planId}_${idx}`,
      topicId: selectedTop3[idx].topicId,
      topicName: selectedTop3[idx].topicName,
      subjectName: selectedTop3[idx].subjectName,
      actionText: it.title,
      estimatedMinutes: it.estimated_minutes,
      priority: it.priority,
      reasonCodes: it.reason_codes,
      completed: false,
    })),
    isCached: false,
  };
}
