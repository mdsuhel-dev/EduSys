export const API_ENDPOINTS = {
  AUTH: {
    BASE: '/api/auth',
    LOGIN: '/login',
    SIGNUP: '/signup',
    LOGOUT: '/logout',
    ME: '/me',
    SEND_VERIFICATION_EMAIL: '/email/send-verification',
    VERIFY_EMAIL: '/email/verify',
  },

  /* ==========================================================================
   * EXAMPLE: How to add a new route group (e.g., Courses)
   * ==========================================================================
   * COURSES: {
   *   BASE: '/api/courses',
   *   LIST: '/',
   *   BY_ID: '/:id', // Express route pattern
   * },
   */
} as const;

// Full URLs ready for frontend Axios calls
export const API_ROUTES = {
  AUTH: {
    LOGIN: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.LOGIN}`,
    SIGNUP: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.SIGNUP}`,
    LOGOUT: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.LOGOUT}`,
    ME: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.ME}`,
    SEND_VERIFICATION_EMAIL:
      `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.SEND_VERIFICATION_EMAIL}`,
    VERIFY_EMAIL:
      `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.VERIFY_EMAIL}`,
  },

  /* ==========================================================================
   * EXAMPLE: Full frontend URLs (including dynamic parameter builders)
   * ==========================================================================
   * COURSES: {
   *   LIST: `${API_ENDPOINTS.COURSES.BASE}`,                           // '/api/courses'
   *   BY_ID: (id: string) => `${API_ENDPOINTS.COURSES.BASE}/${id}`,    // '/api/courses/123'
   * },
   */
} as const;
