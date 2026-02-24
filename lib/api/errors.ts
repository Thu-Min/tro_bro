import { NextResponse } from 'next/server';
import type { ErrorCode } from '@/lib/schemas/domain';

export class ApiError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly status: number,
    public readonly details?: string[],
  ) {
    super(message);
  }
}

export function toErrorResponse(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        errorCode: error.code,
        message: error.message,
        details: error.details,
      },
      { status: error.status },
    );
  }

  return NextResponse.json(
    {
      errorCode: 'VALIDATION_FAILED',
      message: 'Unexpected server error during analysis.',
    },
    { status: 500 },
  );
}
