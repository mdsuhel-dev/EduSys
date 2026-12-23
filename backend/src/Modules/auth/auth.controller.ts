import type { AuthUser, LoginDTO, SignupDTO } from '@saas/shared';
import { authServices } from "./auth.service.js";

export const authController = {
  async login(payload: LoginDTO): Promise<{ user: AuthUser; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.login(payload);
    return { user: tokenPayload, token: jwtToken };
  },

  async signup(payload: SignupDTO): Promise<{ user: AuthUser; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.signup(payload);
    return { user: tokenPayload, token: jwtToken };
  },

  async getMe(userId: string): Promise<{ user: AuthUser; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.getMe(userId);
    return { user: tokenPayload, token: jwtToken };
  },
  async verifyEmail(userId: string, otp: string): Promise<{ user: AuthUser; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.verifyEmail(userId, otp);
    return { user: tokenPayload, token: jwtToken };
  },
  async sendVerificationEmail(userId: string): Promise<{ user: AuthUser; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.sendVerificationEmail(userId);
    return { user: tokenPayload, token: jwtToken };
  },
};
