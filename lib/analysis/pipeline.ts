import { createHash } from 'node:crypto';
import { evaluateMaRules } from '@/lib/analysis/ma-rules';
import { buildTraceSummary } from '@/lib/analysis/trace';
import { interpretChartImage } from '@/lib/analysis/interpreter';
import { insertAnalysis } from '@/lib/db/history-repo';

export async function runAnalysisPipeline(params: {
  image: File;
  timeframe: '1m' | '5m' | '15m';
}) {
  const startedAt = Date.now();
  const now = new Date().toISOString();

  const bytes = Buffer.from(await params.image.arrayBuffer());
  const base64 = bytes.toString('base64');
  const imageDigest = createHash('sha256').update(bytes).digest('hex');

  const interpreted = await interpretChartImage({
    imageBase64: base64,
    timeframe: params.timeframe,
  });

  const decision = evaluateMaRules(interpreted);
  const durationMs = Date.now() - startedAt;

  const requestId = crypto.randomUUID();
  const resultId = crypto.randomUUID();

  insertAnalysis({
    request: {
      id: requestId,
      createdAt: now,
      timeframe: params.timeframe,
      symbol: interpreted.symbol === 'OTHER' ? 'OTHER' : 'BTC',
      imageDigest,
      imageMimeType: params.image.type || 'application/octet-stream',
      chartReadable: interpreted.chartReadable,
      maVisible: interpreted.maVisible,
    },
    result: {
      id: resultId,
      createdAt: now,
      durationMs,
      modelName: process.env.OLLAMA_MODEL ?? 'qwen2.5vl:7b',
      payload: decision.result,
    },
    trace: buildTraceSummary(decision.trace),
  });

  return decision.result;
}
