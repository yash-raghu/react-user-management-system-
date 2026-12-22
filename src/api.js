const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('token')
  const headers = new Headers(options.headers)

  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_URL}${path}`, { ...options, headers })

  // An expired/invalid token must not leave the app looking logged in.
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem('token')
    localStorage.removeItem('currentUser')
  }

  return response
}

