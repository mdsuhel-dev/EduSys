import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import config from './config/config.js';
import type { ApiResponse } from '@saas/shared';
import { apiRouter } from './api/index.js';
import { ApiError } from './api/handler.js';

const app = express();

app.use(cors({ origin: config.CLIENT_URL, credentials: true }));
app.use(cookieParser(config.COOKIE_SECRET));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(apiRouter);

app.use((_req: Request, res: Response<ApiResponse<null>>) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    data: null,
  });
});

// Global error boundary matching frontend `ApiResponse`
app.use((err: Error | ApiError, _req: Request, res: Response<ApiResponse<null>>, _next: NextFunction) => {
  const status = err instanceof ApiError ? err.statusCode : 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal server error',
    data: null,
  });
});

export default app;
