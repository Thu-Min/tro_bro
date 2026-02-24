type Meta = Record<string, unknown>;

function log(level: 'info' | 'warn' | 'error', message: string, meta?: Meta) {
  const payload = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...(meta ?? {}),
  };

  const line = JSON.stringify(payload);

  if (level === 'error') {
    console.error(line);
    return;
  }

  if (level === 'warn') {
    console.warn(line);
    return;
  }

  console.log(line);
}

export const logger = {
  info(message: string, meta?: Meta) {
    log('info', message, meta);
  },
  warn(message: string, meta?: Meta) {
    log('warn', message, meta);
  },
  error(message: string, meta?: Meta) {
    log('error', message, meta);
  },
};
