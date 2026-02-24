import { afterEach, describe, expect, it, vi } from 'vitest';
import { evaluateMaRules } from '@/lib/analysis/ma-rules';
import { interpretChartImage } from '@/lib/analysis/interpreter';

describe('analysis decisioning integration', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('uses Ollama stub output and keeps deterministic bias decision', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => ({
          response: JSON.stringify({
            chartReadable: true,
            maVisible: true,
            maRelation: 'MA9_ABOVE_MA21',
            structureSignal: 'CONTINUATION',
            crossoverDetected: true,
            confidence: 83,
            symbol: 'BTC',
            warnings: [],
            setupSummary: 'Bullish continuation.',
          }),
        }),
      })),
    );

    const interpreted = await interpretChartImage({
      imageBase64: 'ZmFrZS1pbWFnZS1kYXRh',
      timeframe: '5m',
    });
    const decision = evaluateMaRules(interpreted);

    expect(decision.result.bias).toBe('LONG');
    expect(decision.result.ruleTriggers).toContain('CROSSOVER_DETECTED');
  });
});
