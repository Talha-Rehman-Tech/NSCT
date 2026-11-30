import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  public statusCode: number;
  public code: string;
  public retryable: boolean;

  constructor(message: string, statusCode = 400, code = "BAD_REQUEST", retryable = false) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.retryable = retryable;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export function notFoundHandler(req: Request, res: Response): void {
  const requestId = req.id || "unknown";
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: `The requested endpoint ${req.method} ${req.originalUrl} was not found on this server.`,
      requestId,
      retryable: false,
    },
  });
}

export function globalErrorHandler(
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const requestId = req.id || "unknown";
  const statusCode = err.statusCode || err.status || 500;
  const code = err.code || (statusCode === 404 ? "NOT_FOUND" : statusCode === 401 ? "UNAUTHORIZED" : statusCode === 403 ? "FORBIDDEN" : "INTERNAL_ERROR");
  const message = err.message || "An unexpected error occurred.";
  const retryable = err.retryable || false;

  // Log 5xx errors
  if (statusCode >= 500) {
    console.error(`[SERVER_ERROR] [${requestId}] ${req.method} ${req.originalUrl}:`, err);
  }

  res.status(statusCode).json({
    error: {
      code,
      message,
      requestId,
      retryable,
    },
  });
}
