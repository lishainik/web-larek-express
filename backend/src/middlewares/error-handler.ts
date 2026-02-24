import { Request, Response, NextFunction } from 'express';
import DefaultError from '../errors/default-error';

const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof DefaultError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  if (err instanceof Error && err.name === 'ValidationError') {
    return res.status(400).json({
      message: err.message,
    });
  }

  return res.status(500).json({
    message: 'Internal server error',
  });
};

export default errorHandler;
