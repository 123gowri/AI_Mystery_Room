import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';
import { ApiError, success } from '../utils/apiResponse.js';

const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email });
const tokenFor = (user) => jwt.sign({ sub: user._id.toString() }, env.jwtSecret, { expiresIn: '7d' });
export async function register(req, res) {
  const email = req.body.email.toLowerCase().trim();
  if (await User.exists({ email })) throw new ApiError(409, 'An account with this email already exists.', 'EMAIL_EXISTS');
  const passwordHash = await bcrypt.hash(req.body.password, 12);
  const user = await User.create({ name: req.body.name, email, passwordHash });
  return success(res, { user: publicUser(user), token: tokenFor(user) }, 'Account created.', 201);
}
export async function login(req, res) {
  const user = await User.findOne({ email: req.body.email.toLowerCase().trim() }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) throw new ApiError(401, 'Email or password is incorrect.', 'INVALID_CREDENTIALS');
  return success(res, { user: publicUser(user), token: tokenFor(user) }, 'Welcome back.');
}
export function me(req, res) { return success(res, { user: publicUser(req.user) }); }
export function logout(req, res) { return success(res, {}, 'You have logged out.'); }
