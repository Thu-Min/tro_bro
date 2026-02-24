import { z } from 'zod';
import type { InterpretedChart, WarningCode } from '@/lib/schemas/domain';
import { generateInterpretation } from '@/lib/ollama/client';
import { buildChartInterpretationPrompt } from '@/lib/ollama/prompts';

const interpretationSchema = z.object({
  chartReadable: z.boolean(),
  maVisible: z.boolean(),
  maRelation: z.enum(['MA9_ABOVE_MA21', 'MA9_BELOW_MA21', 'OVERLAP_OR_FLAT', 'UNKNOWN']),
  structureSignal: z.enum(['CONTINUATION', 'CHOPPY', 'REVERSAL_CANDIDATE', 'UNKNOWN']),
  crossoverDetected: z.boolean(),
  confidence: z.number().min(0).max(100),
  symbol: z.enum(['BTC', 'OTHER', 'UNKNOWN']).optional(),
  warnings: z.array(z.string()).default([]),
  setupSummary: z.string().default('Structure not clear.'),
});

function normalizeWarnings(values: string[]): WarningCode[] {
  const out: WarningCode[] = [];
  for (const value of values) {
    if (
      value === 'LOW_CONFIDENCE' ||
      value === 'UNREADABLE_CHART' ||
      value === 'MISSING_MA_OVERLAYS' ||
      value === 'SIDEWAYS_MARKET' ||
      value === 'MODEL_INTERPRETATION_UNCERTAIN' ||
      value === 'NON_BTC_OR_MULTI_CHART'
    ) {
      out.push(value);
    }
  }

  return out;
}

export async function interpretChartImage(params: {
  imageBase64: string;
  timeframe: '1m' | '5m' | '15m';
}): Promise<InterpretedChart> {
  const prompt = buildChartInterpretationPrompt(params.timeframe);
  const generated = await generateInterpretation({
    prompt,
    images: [params.imageBase64],
  });

  const parsedJson = JSON.parse(generated.response);
  const parsed = interpretationSchema.parse(parsedJson);

  return {
    chartReadable: parsed.chartReadable,
    maVisible: parsed.maVisible,
    maRelation: parsed.maRelation,
    structureSignal: parsed.structureSignal,
    crossoverDetected: parsed.crossoverDetected,
    confidence: Math.round(parsed.confidence),
    symbol: parsed.symbol,
    timeframe: params.timeframe,
    warnings: normalizeWarnings(parsed.warnings),
    setupSummary: parsed.setupSummary,
  };
}
