import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { connectDb } from './config/db';
import healthRoutes from './routes/healthRoutes';

async function start() {
  const app = express();
  app.use(cors({ origin: '*'}));
  app.use(express.json());

  app.use('/api/health', healthRoutes);

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'LifeSim AI backend' });
  });

  await connectDb();

  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server', err);
  process.exit(1);
});
