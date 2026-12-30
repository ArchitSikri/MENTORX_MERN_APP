const defaultApiUrl = import.meta.env.DEV ? '' : 'https://mentorx-mern-app.onrender.com'

export const API_BASE_URL = (import.meta.env.VITE_API_URL ?? defaultApiUrl).replace(/\/$/, '')
