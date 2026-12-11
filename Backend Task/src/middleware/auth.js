import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next(new AppError(401, 'Missing or malformed Authorization header'));
  }

  const token = header.slice(7).trim();
  if (!token) {
    return next(new AppError(401, 'Bearer token is required'));
  }

  try {
    const secret = process.env.JWT_SECRET || 'osumare-dev-secret-change-in-prod';
    req.user = jwt.verify(token, secret);
    return next();
  } catch {
    return next(new AppError(401, 'Invalid or expired token'));
  }
}
