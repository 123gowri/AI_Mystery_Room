import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';
import { ApiError } from '../utils/apiResponse.js';

export async function requireAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null;
    if (!token) throw new ApiError(401, 'Please log in to continue.', 'UNAUTHORIZED');
    const payload = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(payload.sub).select('_id name email');
    if (!user) throw new ApiError(401, 'Your session is no longer valid. Please log in again.', 'UNAUTHORIZED');
    req.user = user;
    next();
  } catch (error) { next(error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError ? new ApiError(401, 'Your session has expired. Please log in again.', 'UNAUTHORIZED') : error); }
}
