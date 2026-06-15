export const ApiRoutes = {
  GROUPS: '/groups',
  GROUP_LESSONS: (id: number) => `/groups/${id}/lessons`,
  DEPARTMENTS: '/departments',
  CONTACTS: '/contacts',
  ABOUT: '/about',
  APPEALS: '/appeals',
  LOGIN: '/auth/login',
  ME: '/auth/me',
} as const
