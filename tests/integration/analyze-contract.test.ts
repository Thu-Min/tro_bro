import { describe, expect, it } from 'vitest';
import { analyzeResponseSchema } from '@/lib/schemas/api';

describe('analyze response contract', () => {
  it('accepts a valid analyze payload', () => {
    const payload = {
      bias: 'NO_TRADE',
      confidence: 62,
      ruleTriggers: ['NO_TRADE_GUARDRAIL'],
      setupSummary: 'No clear and safe MA setup.',
      riskNote: 'Educational coaching only.',
      invalidation: 'Wait for clearer structure.',
      warnings: ['LOW_CONFIDENCE'],
    };

    expect(analyzeResponseSchema.parse(payload)).toEqual(payload);
  });
});
