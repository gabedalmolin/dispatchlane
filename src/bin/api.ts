import { buildApp } from '../app';
import { loadEnv } from '../config/env';

async function main(): Promise<void> {
  const env = loadEnv();
  const app = buildApp();

  const shutdown = async (signal: string): Promise<void> => {
    app.log.info({ signal }, 'Shutting down API');
    await app.close();
    process.exit(0);
  };

  process.on('SIGINT', () => {
    void shutdown('SIGINT');
  });

  process.on('SIGTERM', () => {
    void shutdown('SIGTERM');
  });

  try {
    await app.listen({
      host: env.host,
      port: env.port
    });
  } catch (error) {
    app.log.error(error, 'Failed to start API');
    process.exit(1);
  }
}

void main();
