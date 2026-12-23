import { verifyPassword, hashPassword } from "../../utility/PassHass.js";
import { signToken, verifyToken } from "../../utility/jwt.js";
import { userRepository } from "../../database/repositories/user.repository.js";
import { ApiError } from "../../api/handler.js";
import type { loginDTO, AuthUserResponse } from "@saas/shared";
import { otpStore } from "../Email.Module/otpCache.js";

// Helper to keep payload construction DRY
const buildAuthResponse = (
  user: any,
): { tokenPayload: AuthUserResponse; jwtToken: string } => {
  const tokenPayload: AuthUserResponse = {
    Id: user.id,
    email: user.email,
    role: user.role,
    status: user.status,
  };
  const jwtToken = signToken(tokenPayload);
  return { tokenPayload, jwtToken };
};

export const authServices = {
  async login(
    payload: loginDTO,
  ): Promise<{ tokenPayload: AuthUserResponse; jwtToken: string }> {
    const user = await userRepository.findByEmailForAuth(payload.email);
    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    const isCorrect = await verifyPassword(
      payload.password,
      user.password_hash as string,
    );
    if (!isCorrect) {
      throw new ApiError(401, "Invalid credentials");
    }

    return buildAuthResponse(user);
  },

  async signup(
    payload: loginDTO,
  ): Promise<{ tokenPayload: AuthUserResponse; jwtToken: string }> {
    const existingUser = await userRepository.findByEmailForAuth(payload.email);
    if (existingUser) {
      throw new ApiError(409, "Email already registered");
    }

    const passwordHash = await hashPassword(payload.password);
    if (!passwordHash) {
      throw new ApiError(500, "Failed to process password");
    }

    // Pass password_hash instead of plain-text password
    const newUser = await userRepository.create({
      email: payload.email,
      password_hash: passwordHash,
    });

    if (!newUser) {
      throw new ApiError(500, "Failed to create user");
    }

    return buildAuthResponse(newUser);
  },

  async getMe(
    token: string,
  ): Promise<{ tokenPayload: AuthUserResponse; jwtToken: string }> {
    let decoded: AuthUserResponse;
    try {
      decoded = verifyToken(token);
    } catch {
      throw new ApiError(401, "Invalid or expired token");
    }

    const user = await userRepository.findById(decoded.Id);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return buildAuthResponse(user);
  },

  async verifyMaile(
    otp: string,
    token: string,
  ): Promise<{ tokenPayload: AuthUserResponse; jwtToken: string }> {
    let decoded: AuthUserResponse;
    try {
      decoded = verifyToken(token);
    } catch {
      throw new ApiError(401, "Invalid or expired token");
    }

    const verifyOtp = await otpStore.verify(decoded.email, otp);

    if (!verifyOtp) {
      throw new ApiError(400, "Unable to verify email");
    }
    const user = await userRepository.markEmailVerified(decoded.Id);
    if (!user) {
      throw new ApiError(400, "Unable to verify email");
    }

    return buildAuthResponse(user);
  },

  async sendMail(token: string) {
    let decoded: AuthUserResponse;
    try {
      decoded = verifyToken(token);
    } catch {
      throw new ApiError(401, "Invalid or expired token");
    }

    const otp = await otpStore.generateAndSendOtp(decoded.email);
    if (!otp) {
      throw new ApiError(400, "Unable to send Email");
    }

    const user = await userRepository.findById(decoded.Id);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return buildAuthResponse(user);
  },
};
