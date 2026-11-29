import { NextResponse } from "next/server";

export interface ApiErrorPayload {
  error: {
    code: string;
    message: string;
    requestId: string;
  };
}

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function apiError(
  message: string,
  codeOrStatus: string | number = "BAD_REQUEST",
  status = 400
) {
  let code = "BAD_REQUEST";
  let httpStatus = status;

  if (typeof codeOrStatus === "number") {
    httpStatus = codeOrStatus;
    code =
      httpStatus === 401
        ? "UNAUTHORIZED"
        : httpStatus === 403
        ? "FORBIDDEN"
        : httpStatus === 404
        ? "NOT_FOUND"
        : httpStatus === 500
        ? "INTERNAL_ERROR"
        : "BAD_REQUEST";
  } else if (typeof codeOrStatus === "string") {
    code = codeOrStatus;
  }

  const requestId = `req_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  return NextResponse.json<ApiErrorPayload>(
    {
      error: {
        code,
        message,
        requestId,
      },
    },
    { status: httpStatus }
  );
}
