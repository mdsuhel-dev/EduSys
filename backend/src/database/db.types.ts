import {
  ColumnType,
  Generated,
  Insertable,
  Selectable,
  Updateable,
} from 'kysely';

// 1. Strict unions matching your PostgreSQL CHECK constraints
export type UserRole = 'user' | 'superadmin';
export type UserStatus = 'active' | 'suspended' | 'pending_verification' | 'deleted';

// 2. Shape of your JSONB metadata column
export type UserMetadata = Record<string, unknown>;

// 3. Kysely Table Definition
export interface UsersTable {
  // Generated<T>: Optional on INSERT, always present on SELECT
  id: Generated<string>;
  
  email: string;
  email_verified_at: Date | null;
  password_hash: string | null;

  role: Generated<UserRole>;
  status: Generated<UserStatus>;

  failed_login_attempts: Generated<number>;
  locked_until: Date | null;
  last_login_at: Date | null;

  // ColumnType<SelectType, InsertType, UpdateType>
  metadata: ColumnType<UserMetadata, UserMetadata | undefined, UserMetadata>;

  // Timestamps are strings/Dates on SELECT, optional on INSERT, never manually updated
  created_at: ColumnType<Date, string | undefined, never>;
  updated_at: ColumnType<Date, string | undefined, never>;
  deleted_at: Date | null;
}

// 4. Helper Types for your Services & Controllers
export type User = Selectable<UsersTable>;
export type NewUser = Insertable<UsersTable>;
export type UserUpdate = Updateable<UsersTable>;

// 5. Safe Public User Type (Never send password_hash to the frontend)
export type SafeUser = Omit<User, 'password_hash'>;

// 6. Main Database Interface (Pass this to new Kysely<Database>(...))
export interface Database {
  users: UsersTable;
}
