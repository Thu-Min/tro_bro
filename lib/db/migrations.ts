import { getDb } from '@/lib/db/sqlite';

export function runMigrations() {
  const db = getDb();

  db.exec(`
    CREATE TABLE IF NOT EXISTS analysis_requests (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      timeframe TEXT NOT NULL,
      symbol TEXT NOT NULL,
      image_digest TEXT NOT NULL,
      image_mime_type TEXT NOT NULL,
      chart_readable INTEGER NOT NULL,
      ma_visible INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS analysis_results (
      id TEXT PRIMARY KEY,
      request_id TEXT NOT NULL REFERENCES analysis_requests(id) ON DELETE CASCADE,
      bias TEXT NOT NULL,
      confidence INTEGER NOT NULL,
      rule_triggers TEXT NOT NULL,
      setup_summary TEXT NOT NULL,
      risk_note TEXT NOT NULL,
      invalidation TEXT NOT NULL,
      warnings TEXT NOT NULL,
      duration_ms INTEGER NOT NULL,
      model_name TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rule_traces (
      id TEXT PRIMARY KEY,
      analysis_result_id TEXT NOT NULL REFERENCES analysis_results(id) ON DELETE CASCADE,
      trace_json TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_analysis_results_created_at
      ON analysis_results(created_at DESC);
  `);
}
