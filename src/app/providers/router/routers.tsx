export const routes = {
  home: '/',
  catalog: '/catalog',
  users: (id = ':id') => `/users/${id}`,

  profile: {
    public: (id = ':id') => `/profile/${id}`,
    private: '/profile',
    favorites: 'profile/favorites',
    requests: 'profile/requests',
    exchanges: 'profile/exchanges',
  },

  auth: {
    register: '/auth/register',
    login: '/auth/login',
  },

  errorpage: '*',
} as const;

export const legacy = {
  ...routes,
  notFound: routes.errorpage,
} as const;
