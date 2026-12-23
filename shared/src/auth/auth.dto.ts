import { z } from 'zod';
import { authCredentialsSchema } from './auth.schema';

export type LoginDTO = z.infer<typeof authCredentialsSchema>;
export type SignupDTO = z.infer<typeof authCredentialsSchema>;

export interface VerifyEmailDTO {
  otp: string;
}
