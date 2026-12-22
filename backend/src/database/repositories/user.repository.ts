import { Kysely, sql } from 'kysely';
import { getDatabaseInstance } from '../../config/db.js';
import config from '../../config/config.js';
import { Database, NewUser, SafeUser, User, UserRole, UserUpdate } from '../db.types.js';

// 1. Renamed: Safe columns for public responses
const USER_PUBLIC_COLUMNS = [
  'id',
  'email',
  'email_verified_at',
  'role',
  'status',
  'failed_login_attempts',
  'locked_until',
  'last_login_at',
  'metadata',
  'created_at',
  'updated_at',
  'deleted_at',
] as const;

// 2. Auth columns: Includes password_hash for your service layer to verify
const AUTH_USER_COLUMNS = [
  ...USER_PUBLIC_COLUMNS,
  'password_hash',
] as const;

const db = getDatabaseInstance(config.DB_NAME) as Kysely<Database>;

export const userRepository = {
  /**
   * 1. Create a new user
   */
  async create(data: NewUser): Promise<SafeUser> {
    return await db
      .insertInto('users')
      .values(data)
      .returning(USER_PUBLIC_COLUMNS)
      .executeTakeFirstOrThrow();
  },

  /**
   * 2. Fetch user with password_hash so your AuthService can verify credentials
   */
  async findByEmailForAuth(email: string): Promise<User | undefined> {
    return await db
      .selectFrom('users')
      .select(AUTH_USER_COLUMNS)
      .where('email', '=', email)
      .where('deleted_at', 'is', null)
      .executeTakeFirst();
  },

  /**
   * 3. Find public user profile by ID
   */
  async findById(id: string): Promise<SafeUser | undefined> {
    return await db
      .selectFrom('users')
      .select(USER_PUBLIC_COLUMNS)
      .where('id', '=', id)
      .where('deleted_at', 'is', null)
      .executeTakeFirst();
  },

  /**
   * 4. Record a successful login
   */
  async recordSuccessfulLogin(id: string): Promise<void> {
    await db
      .updateTable('users')
      .set({
        last_login_at: new Date(),
        failed_login_attempts: 0,
        locked_until: null,
      })
      .where('id', '=', id)
      .execute();
  },

  /**
   * 5. Record a failed login & lock account after max attempts
   */
  async recordFailedLogin(id: string, maxAttempts = 5, lockMinutes = 15): Promise<void> {
    await db
      .updateTable('users')
      .set((eb) => ({
        failed_login_attempts: eb('failed_login_attempts', '+', 1),
        locked_until: sql<Date | null>`
          CASE 
            WHEN failed_login_attempts + 1 >= ${maxAttempts} 
            THEN NOW() + (${lockMinutes} || ' minutes')::interval 
            ELSE locked_until 
          END
        `,
      }))
      .where('id', '=', id)
      .execute();
  },

  // =========================================================================
  // ADMIN / USER CONTROL METHODS
  // =========================================================================

  /**
   * 6. Verify user's email address
   */
  async markEmailVerified(id: string): Promise<SafeUser | undefined> {
    return await db
      .updateTable('users')
      .set({
        email_verified_at: new Date(),
        status: 'active',
      })
      .where('id', '=', id)
      .where('deleted_at', 'is', null)
      .returning(USER_PUBLIC_COLUMNS)
      .executeTakeFirst();
  },

  /**
   * 7. Update user role ('user' | 'superadmin')
   */
  async updateRole(id: string, role: UserRole): Promise<SafeUser | undefined> {
    return await db
      .updateTable('users')
      .set({ role })
      .where('id', '=', id)
      .where('deleted_at', 'is', null)
      .returning(USER_PUBLIC_COLUMNS)
      .executeTakeFirst();
  },

  /**
   * 8. Update user status or metadata (e.g., suspend/activate account)
   */
  async updateById(id: string, data: UserUpdate): Promise<SafeUser | undefined> {
    return await db
      .updateTable('users')
      .set(data)
      .where('id', '=', id)
      .where('deleted_at', 'is', null)
      .returning(USER_PUBLIC_COLUMNS)
      .executeTakeFirst();
  },

  /**
   * 9. Soft delete a user
   */
  async softDelete(id: string): Promise<boolean> {
    const result = await db
      .updateTable('users')
      .set({
        deleted_at: new Date(),
        status: 'deleted',
      })
      .where('id', '=', id)
      .where('deleted_at', 'is', null)
      .executeTakeFirst();

    return Number(result.numUpdatedRows) > 0;
  },
};
