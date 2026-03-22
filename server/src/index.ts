import http from 'http';
import app from './app';
import { config } from './config';
import { connectDatabase } from './db/connection';
import { setupSocket } from './socket';
import { logger } from './utils/logger';

async function main(): Promise<void> {
  await connectDatabase();

  const server = http.createServer(app);
  setupSocket(server);

  server.listen(config.port, () => {
    logger.info(`Server running on port ${config.port}`);
  });
}

main().catch((error) => {
  logger.error('Failed to start server', { error: String(error) });
  process.exit(1);
});
