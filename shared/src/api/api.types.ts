// Standard response wrapper returned by all backend endpoints
export interface ApiResponse<T = null> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

// Auth response payload
export interface AuthUserResponse {
  id: string;
  email: string;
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
