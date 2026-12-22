import { Router } from 'express';
import { authApiRouter } from './auth.api.js';

export const apiRouter = Router();

apiRouter.use(authApiRouter);
// Future resources:
// apiRouter.use(coursesApiRouter);
