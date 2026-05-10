export const API_ENDPOINTS = {
  EVENTS: {
    LIST: '/events',
    DETAIL: (id: number) => `/events/${id}`,
    CREATE: '/events',
    REGISTER: (id: number) => `/events/${id}/register`
  }
};
