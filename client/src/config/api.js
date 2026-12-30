const defaultApiUrl = import.meta.env.DEV ? '' : 'https://mentorx-mern-app.onrender.com'
const configuredApiUrl = import.meta.env.VITE_API_URL
const isLocalApiUrl = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$)/i.test(configuredApiUrl ?? '')
const apiUrl = import.meta.env.PROD && isLocalApiUrl ? defaultApiUrl : configuredApiUrl ?? defaultApiUrl

export const API_BASE_URL = apiUrl.replace(/\/$/, '')
