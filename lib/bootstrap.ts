import { runMigrations } from '@/lib/db/migrations';
import { cleanupHistory } from '@/lib/db/history-repo';
import { logger } from '@/lib/observability/logger';

let bootstrapped = false;

export function bootstrapApp() {
  if (bootstrapped) {
    return;
  }

  runMigrations();
  cleanupHistory(30);
  bootstrapped = true;
  logger.info('Application bootstrapped');
}
