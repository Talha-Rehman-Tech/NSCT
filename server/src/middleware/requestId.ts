import { Request, Response, NextFunction } from "express";

declare global {
  namespace Express {
    interface Request {
      id: string;
    }
  }
}

export function requestIdMiddleware(req: Request, res: Response, next: NextFunction): void {
  const existing = req.headers["x-request-id"];
  const id = typeof existing === "string" && existing.length > 0
    ? existing
    : `req_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

  req.id = id;
  res.setHeader("x-request-id", id);
  next();
}
