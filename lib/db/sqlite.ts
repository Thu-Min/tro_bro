import Database from 'better-sqlite3';
import { env } from '@/lib/config';

let db: Database.Database | null = null;

export function getDb() {
  if (!db) {
    db = new Database(env.DATABASE_URL);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
  }

  return db;
}
