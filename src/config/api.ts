// Configuration centralisée de l'API
// Pour iPhone physique: définissez VITE_API_URL dans .env avec l'IP de votre PC

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

export const API_BASE_URL = API_URL

export const apiEndpoints = {
  stats: {
    visits: `${API_URL}/api/stats/visits`,
  },
  professionals: {
    list: `${API_URL}/api/professionals`,
    byId: (id: string | number) =>
      `${API_URL}/api/professionals/${encodeURIComponent(id)}`,
    register: `${API_URL}/api/professionals/register`,
    checkEmail: (email: string) =>
      `${API_URL}/api/professionals/check-email?email=${encodeURIComponent(email)}`,
    signupPaymentStatus: (signupId: string) =>
      `${API_URL}/api/professionals/signup/${encodeURIComponent(signupId)}/status`,
    byCategory: (categoryId: string) =>
      `${API_URL}/api/professionals/category/${categoryId}`,
    likes: (id: number) => `${API_URL}/api/professionals/${id}/likes`,
    like: (id: number) => `${API_URL}/api/professionals/${id}/like`,
  },
  auth: {
    me: `${API_URL}/api/auth/me`,
    forgotPassword: `${API_URL}/api/auth/forgot-password`,
    resetPassword: `${API_URL}/api/auth/reset-password`,
    verifyEmail: `${API_URL}/api/auth/verify-email`,
    resendVerification: `${API_URL}/api/auth/resend-verification`,
    bookings: `${API_URL}/api/auth/me/bookings`,
    clientBookings: `${API_URL}/api/auth/client/bookings`,
    clientFavorites: `${API_URL}/api/auth/client/favorites`,
    professionalFavorites: `${API_URL}/api/auth/me/favorites`,
    registerClient: `${API_URL}/api/auth/register/client`,
    logout: `${API_URL}/api/auth/logout`,
    login: `${API_URL}/api/auth/login`,
    loginProfessional: `${API_URL}/api/auth/login/professional`,
    loginClient: `${API_URL}/api/auth/login/client`,
    adminLogin: `${API_URL}/api/auth/admin/login`,
    acceptAdminInvitation: `${API_URL}/api/auth/admin/invitations/accept`,
  },
  management: {
    profiles: `${API_URL}/api/management/profiles`,
    profile: (type: "client" | "professional", id: number) =>
      `${API_URL}/api/management/profiles/${type}/${encodeURIComponent(id)}`,
    admins: `${API_URL}/api/management/admins`,
    admin: (id: number) =>
      `${API_URL}/api/management/admins/${encodeURIComponent(id)}`,
    stats: (year: number) =>
      `${API_URL}/api/management/stats?year=${encodeURIComponent(year)}`,
  },
  users: {
    byId: (id: number) => `${API_URL}/api/users/${encodeURIComponent(id)}`,
  },
  contact: {
    suggestProfession: `${API_URL}/api/contact/profession-suggestions`,
  },
} as const
