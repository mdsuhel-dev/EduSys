import { verifyPassword, hashPassword } from "../../utility/PassHass.js";
import { signToken, verifyToken } from "../../utility/jwt.js";
import { userRepository } from "../../database/repositories/user.repository.js";
import type { loginDTO, AuthUserResponse } from "@saas/shared";

export const authServices = {
  async login(
    payload: loginDTO,
  ): Promise<{ tokenPayload: AuthUserResponse; jwtToken: string }> {
    const data = await userRepository.findByEmailForAuth(payload.email);
    if (!data) {
      throw new Error("invalid credential");
    }

    const isCorrect = await verifyPassword(
      payload.password,
      data.password_hash as string,
    );
    if (!isCorrect) {
      throw new Error("invalid credential");
    }

    const tokenPayload = {
      Id: data.id,
      email: data.email,
      role: data.role,
      status: data.status,
    };

    const jwtToken = signToken(tokenPayload);

    return { tokenPayload, jwtToken };
  },

  async signup(payload: loginDTO) {
    const hasspass = await hashPassword(payload.password);
    if (!hasspass) {
      throw new Error("internal server error");
    }
    const data = await userRepository.create(payload);
    if (!data) {
      throw new Error("internal server error");
    }
    const tokenPayload = {
      Id: data.id,
      email: data.email,
      role: data.role,
      status: data.status,
    };

    const jwtToken = signToken(tokenPayload);

    return { tokenPayload, jwtToken };
  },

  async getMe(token:string){
    const isVerified  =  verifyToken(token)
    if (!isVerified) {
        throw new Error("invalid Token")
    }
    const data = await userRepository.findById(isVerified.Id)
    if(!data){
        throw new Error("internal Server error")
    }
    const tokenPayload = {
      Id: data.id,
      email: data.email,
      role: data.role,
      status: data.status,
    };

    const jwtToken = signToken(tokenPayload);

    return { tokenPayload, jwtToken };

  }
};
