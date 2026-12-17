import { ZodError } from 'zod';
import { env } from '../config/env.js';

export function notFound(req, res) { res.status(404).json({ success: false, message: 'The requested resource was not found.', errorCode: 'NOT_FOUND' }); }
export function errorHandler(error, req, res, next) {
  if (error instanceof ZodError) return res.status(400).json({ success: false, message: error.issues[0]?.message || 'Input validation failed.', errorCode: 'VALIDATION_FAILED' });
  const status = error.status || 500;
  const message = status >= 500 && env.nodeEnv === 'production' ? 'An unexpected server error occurred.' : error.message;
  if (status >= 500) console.error(error);
  return res.status(status).json({ success: false, message, errorCode: error.errorCode || 'SERVER_ERROR' });
}
