const SESSION_KEY = 'mangashop-session'

export async function api(path, { method = 'GET', body, token } = {}) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(payload.error?.message || 'Error inesperado del servidor')
    error.details = payload.error?.details || []
    throw error
  }
  return payload.data
}

export const login = (email, password) =>
  api('/users/login', { method: 'POST', body: { email, password } })

export const register = (user) =>
  api('/users/register', { method: 'POST', body: user })

export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY))
  } catch {
    return null
  }
}

export const saveSession = (session) =>
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))

export const clearSession = () => localStorage.removeItem(SESSION_KEY)
