// Standard response wrapper returned by all backend endpoints
export interface ApiResponse<T = null> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

export type UserRole = 'user' | 'superadmin';
export type UserStatus = 'active' | 'suspended' | 'pending_verification' | 'deleted';

// Auth response payload
export interface AuthUserResponse {
  Id: string;
  email: string;
  role: UserRole;
  status:UserStatus;
}

/* ============================================================================
 * EXAMPLE: How to add response types for a new feature (e.g., Courses)
 * ============================================================================
 * export interface CourseResponse {
 *   id: string;
 *   title: string;
 *   instructorId: string;
 * }
 */
