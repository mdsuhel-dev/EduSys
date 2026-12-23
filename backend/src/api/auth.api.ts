import { Router } from 'express';
import {
  API_ROUTES,
  type loginDTO,
  type AuthUserResponse,
} from '@saas/shared';
import { defineEndpoint, ApiError } from './handler.js';
import { authController } from '../Modules/Auth.Module/auth.controller.js';

export const authApiRouter = Router();

// POST /auth/login
authApiRouter.post(
  API_ROUTES.AUTH.LOGIN,
  defineEndpoint<AuthUserResponse, loginDTO>(async ({ body, setCookie }) => {
    const { user, token } = await authController.login(body);
    setCookie('token', token);

    return {
      success: true,
      message: 'Login successful',
      data: user,
    };
  })
);

// POST /auth/signup
authApiRouter.post(
  API_ROUTES.AUTH.SIGNUP,
  defineEndpoint<AuthUserResponse, loginDTO>(async ({ body, setCookie }) => {
    const { user, token } = await authController.signup(body);
    setCookie('token', token);

    return {
      success: true,
      message: 'Account created',
      data: user,
    };
  })
);

// POST /auth/logout
authApiRouter.post(
  API_ROUTES.AUTH.LOGOUT,
  defineEndpoint<null>(async ({ clearCookie }) => {
    clearCookie('token');

    return {
      success: true,
      message: 'Logged out',
      data: null,
    };
  })
);

// GET /auth/me
authApiRouter.get(
  API_ROUTES.AUTH.ME,
  defineEndpoint<AuthUserResponse>(async ({ cookies, setCookie }) => {
    if (!cookies.token) {
      throw new ApiError(401, 'Not authenticated');
    }

    const { user, token } = await authController.getMe(cookies.token);
    setCookie('token', token);

    return {
      success: true,
      message: 'Authenticated',
      data: user,
    };
  })
);
