import { NextResponse } from 'next/server';
import { z } from 'zod';
import { ApiError, toErrorResponse } from '@/lib/api/errors';
import { runAnalysisPipeline } from '@/lib/analysis/pipeline';
import { analyzeResponseSchema } from '@/lib/schemas/api';
import { logger } from '@/lib/observability/logger';

const timeframeSchema = z.enum(['1m', '5m', '15m']);

export async function POST(request: Request) {
  const startedAt = Date.now();

  try {
    const formData = await request.formData();

    const timeframe = timeframeSchema.parse(formData.get('timeframe'));
    const screenshot = formData.get('screenshot');

    if (!(screenshot instanceof File)) {
      throw new ApiError('INVALID_REQUEST', 'Screenshot file is required.', 400);
    }

    if (!screenshot.type.startsWith('image/')) {
      throw new ApiError('INVALID_IMAGE', 'Unsupported file type for screenshot.', 422);
    }

    const result = await runAnalysisPipeline({
      image: screenshot,
      timeframe,
    });

    const validated = analyzeResponseSchema.parse(result);
    logger.info('analysis.completed', {
      durationMs: Date.now() - startedAt,
      bias: validated.bias,
      confidence: validated.confidence,
    });

    return NextResponse.json(validated);
  } catch (error) {
    logger.error('analysis.failed', {
      durationMs: Date.now() - startedAt,
      error: error instanceof Error ? error.message : String(error),
    });

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          errorCode: 'VALIDATION_FAILED',
          message: 'Invalid analyze request payload.',
          details: error.issues.map((issue) => issue.message),
        },
        { status: 400 },
      );
    }

    return toErrorResponse(error);
  }
}
