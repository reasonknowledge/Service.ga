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
    register: `${API_URL}/api/professionals/register`,
    checkEmail: (email: string) =>
      `${API_URL}/api/professionals/check-email?email=${encodeURIComponent(email)}`,
    byCategory: (categoryId: string) =>
      `${API_URL}/api/professionals/category/${categoryId}`,
    likes: (id: number, userId?: string | null) =>
      `${API_URL}/api/professionals/${id}/likes${userId ? `?user_id=${userId}` : ""}`,
    like: (id: number) => `${API_URL}/api/professionals/${id}/like`,
  },
  auth: {
    loginProfessional: `${API_URL}/api/auth/login/professional`,
    loginClient: `${API_URL}/api/auth/login/client`,
  },
} as const
