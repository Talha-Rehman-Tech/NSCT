/**
 * NSCT Pulse — Unified Architecture & Backend Integration Configuration
 * Designed to seamlessly bridge Next.js with future Node.js, Python AI models, and AWS cloud services.
 */

export type BackendMode = "local_storage" | "nodejs_server" | "python_fastapi" | "aws_serverless";

export interface ApiConfig {
  mode: BackendMode;
  nodeBackendUrl: string;
  pythonModelUrl: string;
  aws: {
    region: string;
    dynamoTableSessions: string;
    dynamoTableQuestions: string;
    s3BucketAssets: string;
    bedrockModelId: string;
    cognitoUserPoolId?: string;
  };
  features: {
    enableAiExplanations: boolean;
    enableAdaptiveDifficulty: boolean;
    enableAwsSync: boolean;
  };
}

export const API_CONFIG: ApiConfig = {
  // Can be overridden via NEXT_PUBLIC_BACKEND_MODE env variable
  mode: (process.env.NEXT_PUBLIC_BACKEND_MODE as BackendMode) || "local_storage",
  
  // Future Node.js REST/Express/NestJS backend URL
  nodeBackendUrl: process.env.NEXT_PUBLIC_NODE_BACKEND_URL || "http://localhost:5000/api/v1",
  
  // Future Python (FastAPI/PyTorch/vLLM) model serving endpoint
  pythonModelUrl: process.env.NEXT_PUBLIC_PYTHON_MODEL_URL || "http://localhost:8000/api/v1",
  
  // AWS Configuration
  aws: {
    region: process.env.NEXT_PUBLIC_AWS_REGION || "us-east-1",
    dynamoTableSessions: process.env.NEXT_PUBLIC_AWS_DYNAMO_SESSIONS || "nsct_pulse_sessions",
    dynamoTableQuestions: process.env.NEXT_PUBLIC_AWS_DYNAMO_QUESTIONS || "nsct_pulse_questions",
    s3BucketAssets: process.env.NEXT_PUBLIC_AWS_S3_BUCKET || "nsct-pulse-assets",
    bedrockModelId: process.env.NEXT_PUBLIC_AWS_BEDROCK_MODEL || "anthropic.claude-3-haiku-20240307-v1:0",
    cognitoUserPoolId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL,
  },
  
  features: {
    enableAiExplanations: process.env.NEXT_PUBLIC_ENABLE_AI_EXPLAIN === "true",
    enableAdaptiveDifficulty: false,
    enableAwsSync: process.env.NEXT_PUBLIC_ENABLE_AWS_SYNC === "true",
  },
};
