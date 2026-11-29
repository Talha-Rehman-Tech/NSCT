import { API_CONFIG } from "./config";
import { TestSession } from "@/types";

/**
 * AWS Integration Adapter
 * Ready to sync sessions and telemetry with AWS DynamoDB, S3, or API Gateway.
 */
export class AwsSyncAdapter {
  private static isConfigured(): boolean {
    return (
      API_CONFIG.features.enableAwsSync &&
      Boolean(process.env.NEXT_PUBLIC_AWS_REGION)
    );
  }

  /**
   * Syncs a completed test session to AWS DynamoDB / API Gateway
   */
  public static async syncSessionToAws(session: TestSession): Promise<{ success: boolean; awsRecordId?: string }> {
    if (!this.isConfigured()) {
      return { success: false };
    }

    try {
      const response = await fetch("/api/v1/aws/sync-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session,
          table: API_CONFIG.aws.dynamoTableSessions,
          region: API_CONFIG.aws.region,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return { success: true, awsRecordId: data.recordId };
      }
    } catch (err) {
      console.error("AWS sync failed", err);
    }

    return { success: false };
  }
}
