import { getSupabaseAdmin } from "../../database/client.js";

export interface StudyPlanRecord {
  id: string;
  student_id: string;
  algorithm_version: string;
  blueprint_version_id: string | null;
  generated_at: string;
}

export interface StudyPlanItemRecord {
  id: string;
  plan_id: string;
  day_index: number;
  topic_id: string | null;
  title: string;
  estimated_minutes: number;
  priority: "high" | "medium" | "low";
  reason_codes: string[];
  evidence: Record<string, any>;
  completed: boolean;
}

export class StudyPlanRepository {
  async findLatestPlanByStudentId(studentId: string): Promise<{
    plan: StudyPlanRecord;
    items: StudyPlanItemRecord[];
  } | null> {
    const supabase = getSupabaseAdmin();
    const { data: plan, error: pErr } = await supabase
      .from("study_plans")
      .select("*")
      .eq("student_id", studentId)
      .order("generated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (pErr || !plan) return null;

    const { data: items, error: iErr } = await supabase
      .from("study_plan_items")
      .select("*")
      .eq("plan_id", plan.id)
      .order("day_index", { ascending: true });

    if (iErr) throw iErr;

    return {
      plan,
      items: items || [],
    };
  }

  async createPlan(
    studentId: string,
    algorithmVersion: string,
    blueprintVersionId: string | null,
    items: Array<Omit<StudyPlanItemRecord, "id" | "plan_id" | "completed">>
  ): Promise<{ plan: StudyPlanRecord; items: StudyPlanItemRecord[] }> {
    const supabase = getSupabaseAdmin();

    const { data: plan, error: pErr } = await supabase
      .from("study_plans")
      .insert({
        student_id: studentId,
        algorithm_version: algorithmVersion,
        blueprint_version_id: blueprintVersionId,
        generated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (pErr) throw pErr;

    const rows = items.map((item) => ({
      ...item,
      plan_id: plan.id,
      completed: false,
    }));

    const { data: savedItems, error: iErr } = await supabase
      .from("study_plan_items")
      .insert(rows)
      .select();

    if (iErr) throw iErr;

    return {
      plan,
      items: savedItems || [],
    };
  }

  async updateItemStatus(itemId: string, completed: boolean): Promise<StudyPlanItemRecord> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("study_plan_items")
      .update({ completed })
      .eq("id", itemId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}

export const studyPlanRepository = new StudyPlanRepository();
