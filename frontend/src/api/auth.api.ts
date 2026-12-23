import {
  API_ROUTES,
  type LoginDTO,
  type AuthUser,
  type VerifyEmailDTO,
} from '@saas/shared';
import { request } from './axios';

export const authApi = {
  login: (payload: LoginDTO) =>
    request<AuthUser, LoginDTO>({
      method: 'POST',
      url: API_ROUTES.AUTH.LOGIN,
      data: payload,
    }),

  signup: (payload: LoginDTO) =>
    request<AuthUser, LoginDTO>({
      method: 'POST',
      url: API_ROUTES.AUTH.SIGNUP,
      data: payload,
    }),

  logout: () =>
    request<null>({
      method: 'POST',
      url: API_ROUTES.AUTH.LOGOUT,
    }),

  // Uses { silent: true } so an unauthenticated 401 on page load won't trigger a toast
  getMe: () =>
    request<AuthUser>(
      {
        method: 'GET',
        url: API_ROUTES.AUTH.ME,
      },
      { silent: true }
    ),

  sendVerificationEmail: () =>
    request<AuthUser>(
      {
        method: 'POST',
        url: API_ROUTES.AUTH.SEND_VERIFICATION_EMAIL,
      },
      { silent: false }
    ),

  verifyEmail: (payload: VerifyEmailDTO) =>
    request<AuthUser, VerifyEmailDTO>({
      method: 'POST',
      url: API_ROUTES.AUTH.VERIFY_EMAIL,
      data: payload,
    }),

};

/* ============================================================================
 * EXAMPLE: How to add a new API service file in the future
 * File: `frontend/src/api/courses.api.ts`
 * ============================================================================
 * import {
 *   API_ROUTES,
 *   type CourseResponse,
 *   type CreateCourseDTO,
 * } from '@saas/shared';
 * import { request } from './axios';
 *
 * export const coursesApi = {
 *   // 1. GET request (list)
 *   getAll: () =>
 *     request<CourseResponse[]>({
 *       method: 'GET',
 *       url: API_ROUTES.COURSES.LIST,
 *     }),
 *
 *   // 2. GET request with dynamic :id parameter
 *   getById: (id: string) =>
 *     request<CourseResponse>({
 *       method: 'GET',
 *       url: API_ROUTES.COURSES.BY_ID(id),
 *     }),
 *
 *   // 3. POST request with typed body
 *   create: (payload: CreateCourseDTO) =>
 *     request<CourseResponse, CreateCourseDTO>({
 *       method: 'POST',
 *       url: API_ROUTES.COURSES.LIST,
 *       data: payload,
 *     }),
 *
 *   // 4. DELETE request
 *   remove: (id: string) =>
 *     request<null>({
 *       method: 'DELETE',
 *       url: API_ROUTES.COURSES.BY_ID(id),
 *     }),
 * };
 */

