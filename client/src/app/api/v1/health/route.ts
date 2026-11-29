import { NextResponse } from "next/server";
import { API_CONFIG } from "@/lib/api/config";
import { QUESTION_BANK } from "@/data/questions";
import { SYLLABUS_SUBJECTS } from "@/data/syllabus";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    platform: "NSCT Pulse",
    version: "2.0.0",
    timestamp: new Date().toISOString(),
    backendMode: API_CONFIG.mode,
    telemetry: {
      totalCompetencies: SYLLABUS_SUBJECTS.length,
      totalQuestionsAvailable: QUESTION_BANK.length,
    },
    integrations: {
      nodeBackendReady: Boolean(API_CONFIG.nodeBackendUrl),
      pythonModelReady: Boolean(API_CONFIG.pythonModelUrl),
      awsConfigured: Boolean(API_CONFIG.aws.region),
    },
  });
}
