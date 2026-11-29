import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { healthRouter } from "./routes/health.js";
import { profileRouter } from "./routes/profile.js";
import { battleRouter } from "./routes/battle.js";
import { attemptsRouter } from "./routes/attempts.js";
import { isSupabaseConfigured } from "./config/supabase.js";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Configure CORS
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((s) => s.trim())
  : ["http://localhost:8080", "http://localhost:3000"];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or Postman)
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.indexOf(origin) !== -1 ||
        origin.includes("localhost") ||
        origin.includes("127.0.0.1")
      ) {
        return callback(null, true);
      }
      return callback(null, true); // Dev-friendly permissive CORS
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

// Middleware
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/health", healthRouter);
app.use("/api/v1/health", healthRouter);
app.use("/api/profile", profileRouter);
app.use("/api/battle", battleRouter);
app.use("/api/attempts", attemptsRouter);

// Root route
app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "Welcome to NSCT Pulse Express API Server",
    version: "1.0.0",
    docs: {
      health: "/health",
      profile: "/api/profile?userId={id}",
      battle: "POST /api/battle",
      attempts: "/api/attempts?userId={id}",
    },
    supabaseReady: isSupabaseConfigured(),
  });
});

// 404 Handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: "Not Found",
    message: "Endpoint does not exist on this server",
  });
});

// Global Error Handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[Server Error]:", err);
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n=================================================`);
  console.log(`🚀 NSCT Pulse Express Server running on port ${PORT}`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🩺 Health: http://localhost:${PORT}/health`);
  console.log(`🗄️  Supabase Connected: ${isSupabaseConfigured() ? "YES ✅" : "NO ⚠️ (Using in-memory fallbacks)"}`);
  console.log(`=================================================\n`);
});

export default app;
