import { Router } from 'express';
import {
  API_ROUTES,
  authCredentialsSchema,
  verifyEmailSchema,
  type AuthUser,
  type LoginDTO,
  type SignupDTO,
  type VerifyEmailDTO,
} from '@saas/shared';
import { defineEndpoint, ApiError } from './handler.js';
import { authController } from '../Modules/auth/auth.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import config from '../config/config.js';

export const authApiRouter = Router();

// POST /auth/login
authApiRouter.post(
  API_ROUTES.AUTH.LOGIN,
  defineEndpoint<AuthUser, LoginDTO>(
    async ({ body, setCookie }) => {
      const validated = authCredentialsSchema.parse(body);
      const { user, token } = await authController.login(validated);
      setCookie(config.COOKIE_NAME, token);

      return {
        success: true,
        message: 'Login successful',
        data: user,
      };
    },
  ),
);

authApiRouter.post(
  API_ROUTES.AUTH.SIGNUP,
  defineEndpoint<AuthUser, SignupDTO>(async ({ body, setCookie }) => {
    const validated = authCredentialsSchema.parse(body);
    const { user, token } = await authController.signup(validated);
    setCookie(config.COOKIE_NAME, token);

    return {
      success: true,
      message: 'Account created',
      data: user,
      statusCode: 201,
    };
  }),
);

authApiRouter.post(
  API_ROUTES.AUTH.LOGOUT,
  defineEndpoint<null>(async ({ clearCookie }) => {
    clearCookie(config.COOKIE_NAME);

    return {
      success: true,
      message: 'Logged out',
      data: null,
    };
  }),
);

authApiRouter.get(
  API_ROUTES.AUTH.ME,
  authenticate,
  defineEndpoint<AuthUser>(async ({ authUser }) => {
    if (!authUser) {
      throw new ApiError(401, 'Not authenticated');
    }

    const { user } = await authController.getMe(authUser.id);

    return {
      success: true,
      message: 'Authenticated',
      data: user,
    };
  }),
);

authApiRouter.post(
  API_ROUTES.AUTH.SEND_VERIFICATION_EMAIL,
  authenticate,
  defineEndpoint<AuthUser>(async ({ authUser }) => {
    if (!authUser) {
      throw new ApiError(401, 'Not authenticated');
    }

    const { user } = await authController.sendVerificationEmail(authUser.id);

    return {
      success: true,
      message: 'Verification email sent',
      data: user,
    };
  }),
);

authApiRouter.post(
  API_ROUTES.AUTH.VERIFY_EMAIL,
  authenticate,
  defineEndpoint<AuthUser, VerifyEmailDTO>(async ({ authUser, body }) => {
    if (!authUser) {
      throw new ApiError(401, 'Not authenticated');
    }

    const validated = verifyEmailSchema.parse(body);
    const { user } = await authController.verifyEmail(authUser.id, validated.otp);

    return {
      success: true,
      message: 'Email verified',
      data: user,
    };
  }),
);
