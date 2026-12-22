import type { loginDTO, AuthUserResponse } from "@saas/shared";
import { ApiError } from "../../api/handler.js";
import { authServices } from "./auth.service.js";

export const authController = {
  async login(
    payload: loginDTO,
  ): Promise<{ user: AuthUserResponse; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.login(payload);
    const user = tokenPayload;
    console.log(user);
    return { user, token: jwtToken };
  },


  async signup(
    payload: loginDTO,
  ): Promise<{ user: AuthUserResponse; token: string }> {
    const { tokenPayload, jwtToken } = await authServices.signup(payload);
    const user = tokenPayload;
    console.log(user);
    return { user, token: jwtToken };
  },


  async getMe(token: string): Promise<{ user: AuthUserResponse; token: string }> {
    // Verify JWT & fetch user...
    if (!token) throw new ApiError(401, "Invalid session");
    const { tokenPayload, jwtToken } = await authServices.getMe(token);
    const user = tokenPayload;
    console.log(user);
    return { user, token: jwtToken };
  },
};
