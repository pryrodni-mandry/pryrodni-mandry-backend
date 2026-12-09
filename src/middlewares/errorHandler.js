import { HttpError } from 'http-errors';
import { pinoLogger } from '../utils/pino.js';

export const errorHandler = (err, req, res, next) => {
  if (err instanceof HttpError) {
    return res.status(err.status).json({
      message: err.message || err.name,
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue ?? {})[0] ?? 'Field';
    const fieldName = field.charAt(0).toUpperCase() + field.slice(1);

    return res.status(409).json({
      message: `${fieldName} in use`,
    });
  }

  pinoLogger.error({ err }, err.message);

  const isProd = process.env.NODE_ENV === 'production';
  res.status(500).json({
    message: isProd
      ? 'Something went wrong. Please try again later.'
      : err.message,
  });
};
