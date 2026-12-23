export type UserRole = 'user' | 'superadmin';

export type UserStatus =
  | 'active'
  | 'suspended'
  | 'pending_verification'
  | 'deleted';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface AuthSession {
  user: AuthUser;
}
