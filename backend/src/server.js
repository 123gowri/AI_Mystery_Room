import app from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

try {
  if (!env.jwtSecret && env.nodeEnv === 'production') throw new Error('JWT_SECRET must be configured in production.');
  await connectDatabase();
  app.listen(env.port, () => console.info(`AI Mystery Room API listening on port ${env.port}`));
} catch (error) { console.error(`Unable to start API: ${error.message}`); process.exit(1); }
