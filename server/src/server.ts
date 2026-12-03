import { createApp } from "./app.js";
import { config } from "./config/index.js";
import { isDatabaseConfigured } from "./database/client.js";

const app = createApp();
const PORT = config.port;

if (process.env.NODE_ENV !== "production" || process.env.RUN_STANDALONE_SERVER === "true") {
  const server = app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 NSCT Pulse Canonical Express API Server running`);
    console.log(`📍 Port: ${PORT} | Mode: ${config.nodeEnv}`);
    console.log(`🩺 Live Probe:  http://localhost:${PORT}/health/live`);
    console.log(`🩺 Ready Probe: http://localhost:${PORT}/health/ready`);
    console.log(`🗄️  Database Configured: ${isDatabaseConfigured() ? "YES ✅ (Supabase PostgreSQL)" : "NO ⚠️"}`);
    console.log(`======================================================\n`);
  });

  // Graceful Shutdown
  function handleShutdown(signal: string) {
    console.log(`\nReceived ${signal}. Gracefully terminating Express server...`);
    server.close(() => {
      console.log("HTTP server closed. Exiting process.");
      process.exit(0);
    });

    // Force shutdown after 10s timeout
    setTimeout(() => {
      console.error("Forceful shutdown after timeout.");
      process.exit(1);
    }, 10000);
  }

  process.on("SIGTERM", () => handleShutdown("SIGTERM"));
  process.on("SIGINT", () => handleShutdown("SIGINT"));
}

export default app;
