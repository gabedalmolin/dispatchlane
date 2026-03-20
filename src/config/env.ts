import 'dotenv/config';

export interface AppEnv {
  nodeEnv: string;
  host: string;
  port: number;
}

function parsePort(raw: string | undefined): number {
  if (!raw) {
    return 3000;
  }

  const port = Number.parseInt(raw, 10);

  if (Number.isNaN(port) || port <= 0 || port > 65535) {
    throw new Error('PORT must be a valid TCP port');
  }

  return port;
}

export function loadEnv(): AppEnv {
  return {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    host: process.env.HOST ?? '0.0.0.0',
    port: parsePort(process.env.PORT)
  };
}
