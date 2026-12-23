export const API_ENDPOINTS = {
  AUTH: {
    BASE: '/api/auth',
    LOGIN: '/login',
    SIGNUP: '/signup',
    LOGOUT: '/logout',
    ME: '/me',
    VERIFYMAIL:'/verifymail',
    SENDMAIL:'/sendmail',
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
    LOGIN: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.LOGIN}`,     // '/api/auth/login'
    SIGNUP: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.SIGNUP}`,   // '/api/auth/signup'
    LOGOUT: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.LOGOUT}`,   // '/api/auth/logout'
    ME: `${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.ME}`,           // '/api/auth/me'
    VERIFYMail:`${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.VERIFYMAIL}`,    // '/api/auth/verify'
    SENDMAIL:`${API_ENDPOINTS.AUTH.BASE}${API_ENDPOINTS.AUTH.SENDMAIL}`,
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
