import { AppError } from '../utils/AppError.js';

export function notFoundHandler(req, res, next) {
  next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`));
}

export function errorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: {
        message: 'Invalid JSON payload',
        statusCode: 400,
      },
    });
  }

  const statusCode = err.statusCode || 500;
  const message = statusCode >= 500 ? 'Internal server error' : err.message;

  const payload = {
    error: {
      message,
      statusCode,
    },
  };

  if (err.details) {
    payload.error.details = err.details;
  }

  return res.status(statusCode).json(payload);
}
