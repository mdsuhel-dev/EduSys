import { verifyPassword, hashPassword } from "../../common/password.js";
import { signToken } from "../../common/jwt.js";
import { userRepository } from "../../database/repositories/user.repository.js";
import { ApiError } from "../../api/handler.js";
import type { AuthUser, LoginDTO, SignupDTO } from '@saas/shared';
import { otpStore } from "../email/otp-store.js";
import type { SafeUser } from "../../database/db.types.js";

// Helper to keep payload construction DRY
const buildAuthResponse = (
  user: SafeUser,
): { tokenPayload: AuthUser; jwtToken: string } => {
  const tokenPayload: AuthUser = {
    id: user.id,
    email: user.email,
    role: user.role,
    status: user.status,
  };
  const jwtToken = signToken(tokenPayload);
  return { tokenPayload, jwtToken };
};

export const authServices = {
  async login(
    payload: LoginDTO,
  ): Promise<{ tokenPayload: AuthUser; jwtToken: string }> {
    const user = await userRepository.findByEmailForAuth(payload.email);
    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    if (!user.password_hash) {
      throw new ApiError(401, "Invalid credentials");
    }

    if (user.locked_until && user.locked_until > new Date()) {
      throw new ApiError(423, "Account is temporarily locked");
    }

    const isCorrect = await verifyPassword(
      payload.password,
      user.password_hash,
    );
    if (!isCorrect) {
      await userRepository.recordFailedLogin(user.id);
      throw new ApiError(401, "Invalid credentials");
    }

    if (user.status === 'suspended' || user.status === 'deleted') {
      throw new ApiError(403, 'This account is not permitted to sign in');
    }

    await userRepository.recordSuccessfulLogin(user.id);

    return buildAuthResponse(user);
  },

  async signup(
    payload: SignupDTO,
  ): Promise<{ tokenPayload: AuthUser; jwtToken: string }> {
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
    userId: string,
  ): Promise<{ tokenPayload: AuthUser; jwtToken: string }> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return buildAuthResponse(user);
  },

  async verifyEmail(
    userId: string,
    otp: string,
  ): Promise<{ tokenPayload: AuthUser; jwtToken: string }> {
    const existingUser = await userRepository.findById(userId);
    if (!existingUser) {
      throw new ApiError(404, "User not found");
    }

    const verifyOtp = otpStore.verify(existingUser.email, otp);

    if (!verifyOtp) {
      throw new ApiError(400, "Unable to verify email");
    }
    const user = await userRepository.markEmailVerified(userId);
    if (!user) {
      throw new ApiError(400, "Unable to verify email");
    }

    return buildAuthResponse(user);
  },

  async sendVerificationEmail(userId: string): Promise<{ tokenPayload: AuthUser; jwtToken: string }> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (user.email_verified_at !== null) {
      throw new ApiError(409, "Email is already verified");
    }

    const otp = await otpStore.generateAndSendOtp(user.email);
    if (!otp) {
      throw new ApiError(400, "Unable to send Email");
    }

    return buildAuthResponse(user);
  },
};
