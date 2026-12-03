import { Request, Response, NextFunction } from "express";
import { config } from "../config/index.js";
import { AppError } from "./errorHandler.js";

interface RateRecord {
  count: number;
  resetTime: number;
}

export function rateLimiter(options?: { windowMs?: number; max?: number; prefix?: string }) {
  const windowMs = options?.windowMs || config.rateLimitWindowMs;
  const max = options?.max || config.rateLimitMaxRequests;
  const prefix = options?.prefix || "global";
  const hits = new Map<string, RateRecord>();

  // Cleanup stale records periodically without holding event loop open
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, record] of hits.entries()) {
      if (now > record.resetTime) {
        hits.delete(key);
      }
    }
  }, 60000);
  timer.unref();

  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = req.ip || req.socket.remoteAddress || "127.0.0.1";
    const key = `${prefix}:${ip}`;
    const now = Date.now();
    const record = hits.get(key);

    if (!record || now > record.resetTime) {
      hits.set(key, { count: 1, resetTime: now + windowMs });
      res.setHeader("X-RateLimit-Limit", max);
      res.setHeader("X-RateLimit-Remaining", max - 1);
      res.setHeader("X-RateLimit-Reset", Math.ceil(windowMs / 1000));
      return next();
    }

    record.count += 1;
    res.setHeader("X-RateLimit-Limit", max);
    res.setHeader("X-RateLimit-Remaining", Math.max(0, max - record.count));
    res.setHeader("X-RateLimit-Reset", Math.ceil((record.resetTime - now) / 1000));

    if (record.count > max) {
      return next(
        new AppError(
          "Too many requests from this IP. Please wait before making more requests.",
          429,
          "RATE_LIMIT_EXCEEDED",
          true
        )
      );
    }

    return next();
  };
}
