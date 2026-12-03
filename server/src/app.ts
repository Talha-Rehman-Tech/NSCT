import express, { Express, Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";
import { config } from "./config/index.js";
import { requestIdMiddleware } from "./middleware/requestId.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import { notFoundHandler, globalErrorHandler } from "./middleware/errorHandler.js";
import { isDatabaseConfigured } from "./database/client.js";

// Import routers
import { healthRouter } from "./observability/healthRoutes.js";
import { profileV1Router, legacyProfileRouter } from "./modules/profiles/profileRoutes.js";
import { contentV1Router } from "./modules/content/contentRoutes.js";
import { sessionsV1Router, legacyAttemptsRouter } from "./modules/practice/practiceRoutes.js";
import { studyPlanV1Router } from "./modules/study-plans/studyPlanRoutes.js";
import { analyticsV1Router } from "./modules/analytics/analyticsRoutes.js";
import { explanationsV1Router } from "./modules/explanations/explanationRoutes.js";
import { battlesV1Router, legacyBattleRouter } from "./modules/battles/battleRoutes.js";
import { authRouter } from "./modules/auth/authRoutes.js";
import { adminV1Router } from "./modules/admin/adminRoutes.js";

export function createApp(): Express {
  const app: Express = express();
  app.disable("x-powered-by");

  // Security Response Headers
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });

  // 1. Exact CORS Origin Validation
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        let isAllowed = config.clientUrls.includes(origin);
        if (!isAllowed) {
          try {
            const parsed = new URL(origin);
            const host = parsed.hostname.toLowerCase();
            isAllowed =
              (parsed.protocol === "https:" && host.endsWith(".vercel.app")) ||
              ((parsed.protocol === "http:" || parsed.protocol === "https:") &&
                (host === "localhost" || host === "127.0.0.1"));
          } catch {
            isAllowed = false;
          }
        }

        if (isAllowed) {
          return callback(null, true);
        }
        return callback(new Error(`CORS policy violation: Origin '${origin}' is not authorized.`));
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "X-Request-Id", "X-Demo-Bypass"],
    })
  );

  // 2. Correlation Request ID
  app.use(requestIdMiddleware);

  // 3. Request Logging & Body Parsers
  app.use(morgan("dev"));
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));

  // 4. Rate Limiter
  app.use(rateLimiter());

  // 5. Root status discovery
  app.get("/", (_req: Request, res: Response) => {
    res.json({
      name: "NSCT Pulse Canonical API Server",
      version: "2.0.0",
      architecture: "Modular Monolith (Express.js + TypeScript)",
      databaseConnected: isDatabaseConfigured(),
      endpoints: {
        healthLive: "/health/live",
        healthReady: "/health/ready",
        me: "/api/v1/me",
        blueprint: "/api/v1/blueprint",
        sessions: "/api/v1/sessions",
        studyPlan: "/api/v1/study-plan/current",
        analytics: "/api/v1/analytics/topics",
        explainMistake: "POST /api/v1/explain-mistake",
        battles: "/api/v1/battles",
        auth: "/auth",
        admin: "/api/v1/admin",
      },
    });
  });

  // 6. Mount Health & Auth Routes
  app.use("/health", healthRouter);
  app.use("/api/v1/health", healthRouter);
  app.use("/auth", authRouter);

  // 7. Mount Canonical API v1 Domain Modules
  app.use("/api/v1", profileV1Router);
  app.use("/api/v1", contentV1Router);
  app.use("/api/v1/content", contentV1Router);
  app.use("/api/v1/sessions", sessionsV1Router);
  app.use("/api/v1/study-plan", studyPlanV1Router);
  app.use("/api/v1/analytics", analyticsV1Router);
  app.use("/api/v1/explain-mistake", explanationsV1Router);
  app.use("/api/v1/battles", battlesV1Router);
  app.use("/api/v1/admin", adminV1Router);

  // 8. Mount Legacy Routes for Backward Compatibility during migration
  app.use("/api/profile", legacyProfileRouter);
  app.use("/api/battle", legacyBattleRouter);
  app.use("/api/attempts", legacyAttemptsRouter);

  // 9. 404 & Global Error Handling
  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  return app;
}
