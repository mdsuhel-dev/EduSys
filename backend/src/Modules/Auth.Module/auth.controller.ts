import type { loginDTO, AuthUserResponse } from "@saas/shared";
import { ApiError } from "../../api/handler.js";
import { authServices } from "./auth.service.js";

export const authController = {
  async login(payload: loginDTO): Promise<{ user: AuthUserResponse; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.login(payload);
    return { user: tokenPayload, token: jwtToken };
  },

  async signup(payload: loginDTO): Promise<{ user: AuthUserResponse; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.signup(payload);
    return { user: tokenPayload, token: jwtToken };
  },

  async getMe(token?: string): Promise<{ user: AuthUserResponse; token: string }> {
    if (!token) {
      throw new ApiError(401, "Authentication token missing");
    }
    const { tokenPayload, jwtToken } = await authServices.getMe(token);
    return { user: tokenPayload, token: jwtToken };
  },

  async verifyMaile(otp:string,token?: string): Promise<{ user: AuthUserResponse; token: string }> {
    if (!token) {
      throw new ApiError(401, "Authentication token missing");
    }
    const { tokenPayload, jwtToken } = await authServices.verifyMaile(otp,token);

    return { user: tokenPayload, token: jwtToken };
  },
  async sendMail(token?: string): Promise<{ user: AuthUserResponse; token: string }> {
    if (!token) {
      throw new ApiError(401, "Authentication token missing");
    }
    const { tokenPayload, jwtToken } = await authServices.sendMail(token);

    return { user: tokenPayload, token: jwtToken };
  },
};
