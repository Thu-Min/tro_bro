import { getDb } from '@/lib/db/sqlite';
import type { AnalysisResult, RuleTrace } from '@/lib/schemas/domain';

export interface PersistedAnalysis {
  request: {
    id: string;
    createdAt: string;
    timeframe: string;
    symbol: string;
    imageDigest: string;
    imageMimeType: string;
    chartReadable: boolean;
    maVisible: boolean;
  };
  result: {
    id: string;
    createdAt: string;
    durationMs: number;
    modelName: string;
    payload: AnalysisResult;
  };
  trace: RuleTrace;
}

export interface HistoryItem {
  id: string;
  createdAt: string;
  bias: 'LONG' | 'SHORT' | 'NO_TRADE';
  confidence: number;
  setupSummary: string;
  warnings: string[];
}

export function insertAnalysis(record: PersistedAnalysis) {
  const db = getDb();
  const tx = db.transaction(() => {
    db.prepare(
      `INSERT INTO analysis_requests
      (id, created_at, timeframe, symbol, image_digest, image_mime_type, chart_readable, ma_visible)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      record.request.id,
      record.request.createdAt,
      record.request.timeframe,
      record.request.symbol,
      record.request.imageDigest,
      record.request.imageMimeType,
      record.request.chartReadable ? 1 : 0,
      record.request.maVisible ? 1 : 0,
    );

    db.prepare(
      `INSERT INTO analysis_results
      (id, request_id, bias, confidence, rule_triggers, setup_summary, risk_note, invalidation, warnings, duration_ms, model_name, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      record.result.id,
      record.request.id,
      record.result.payload.bias,
      record.result.payload.confidence,
      JSON.stringify(record.result.payload.ruleTriggers),
      record.result.payload.setupSummary,
      record.result.payload.riskNote,
      record.result.payload.invalidation,
      JSON.stringify(record.result.payload.warnings),
      record.result.durationMs,
      record.result.modelName,
      record.result.createdAt,
    );

    db.prepare(
      `INSERT INTO rule_traces
      (id, analysis_result_id, trace_json, created_at)
      VALUES (?, ?, ?, ?)`,
    ).run(
      crypto.randomUUID(),
      record.result.id,
      JSON.stringify(record.trace),
      record.result.createdAt,
    );
  });

  tx();
}

export function listHistory(limit = 20): HistoryItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, created_at, bias, confidence, setup_summary, warnings
       FROM analysis_results
       ORDER BY datetime(created_at) DESC
       LIMIT ?`,
    )
    .all(limit) as Array<{
    id: string;
    created_at: string;
    bias: 'LONG' | 'SHORT' | 'NO_TRADE';
    confidence: number;
    setup_summary: string;
    warnings: string;
  }>;

  return rows.map((row) => ({
    id: row.id,
    createdAt: row.created_at,
    bias: row.bias,
    confidence: row.confidence,
    setupSummary: row.setup_summary,
    warnings: JSON.parse(row.warnings),
  }));
}

export function cleanupHistory(days = 30) {
  const db = getDb();
  db.prepare(
    `DELETE FROM analysis_results WHERE datetime(created_at) < datetime('now', ?)`,
  ).run(`-${days} days`);
}
