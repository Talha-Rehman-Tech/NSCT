import { Request, Response, NextFunction } from "express";
import { config } from "../config/index.js";
import { AppError } from "./errorHandler.js";

interface RateRecord {
  count: number;
  resetTime: number;
}

const hits = new Map<string, RateRecord>();

// Cleanup stale records periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, record] of hits.entries()) {
    if (now > record.resetTime) {
      hits.delete(key);
    }
  }
}, 60000);

export function rateLimiter(options?: { windowMs?: number; max?: number }) {
  const windowMs = options?.windowMs || config.rateLimitWindowMs;
  const max = options?.max || config.rateLimitMaxRequests;

  return (req: Request, _res: Response, next: NextFunction): void => {
    const ip = req.ip || req.socket.remoteAddress || "127.0.0.1";
    const now = Date.now();
    const record = hits.get(ip);

    if (!record || now > record.resetTime) {
      hits.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }

    record.count += 1;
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
