import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { evaluateMaRules } from '@/lib/analysis/ma-rules';
import type { InterpretedChart } from '@/lib/schemas/domain';

function fixture(name: string): InterpretedChart {
  const raw = readFileSync(join(process.cwd(), 'tests/unit/fixtures/ma-rules', name), 'utf-8');
  return JSON.parse(raw) as InterpretedChart;
}

describe('evaluateMaRules', () => {
  it('returns LONG when MA9 is above MA21 with continuation and sufficient confidence', () => {
    const result = evaluateMaRules(fixture('bullish.json'));
    expect(result.result.bias).toBe('LONG');
    expect(result.result.ruleTriggers).toContain('MA9_ABOVE_MA21');
  });

  it('returns SHORT when MA9 is below MA21 with continuation and sufficient confidence', () => {
    const result = evaluateMaRules(fixture('bearish.json'));
    expect(result.result.bias).toBe('SHORT');
    expect(result.result.ruleTriggers).toContain('MA9_BELOW_MA21');
  });

  it('returns NO_TRADE for overlap/choppy structure', () => {
    const result = evaluateMaRules(fixture('overlap.json'));
    expect(result.result.bias).toBe('NO_TRADE');
    expect(result.result.warnings).toContain('SIDEWAYS_MARKET');
  });

  it('returns NO_TRADE when confidence is below 75', () => {
    const result = evaluateMaRules(fixture('low-confidence.json'));
    expect(result.result.bias).toBe('NO_TRADE');
    expect(result.result.warnings).toContain('LOW_CONFIDENCE');
  });
});
