// In development, Vite proxies /api to FastAPI. Set VITE_API_URL to the
// backend origin when the frontend is hosted separately (for example, https://api.example.com).
const API_ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const API_BASE = `${API_ORIGIN}/api`
export const STUDENT_ID = import.meta.env.VITE_STUDENT_ID || '22222222-2222-2222-2222-222222222222'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', 'X-User-Id': STUDENT_ID, ...options.headers },
  })
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    const detail = payload?.detail
    const message = detail === 'DUPLICATE_REGISTRATION' ? 'You’re already registered for this event.'
      : detail === 'EVENT_FULL' ? 'This event has reached capacity.'
      : typeof detail === 'string' ? detail : 'Something went wrong. Please try again.'
    throw new Error(message)
  }
  return payload
}

export const getEvents = (search = '') => request(`/events${search ? `?search=${encodeURIComponent(search)}` : ''}`)
export const getEvent = (id) => request(`/events/${encodeURIComponent(id)}`)
export const getRegistrations = () => request('/me/registrations')
export const registerForEvent = (event_id) => request('/registrations', {
  method: 'POST', body: JSON.stringify({ event_id }),
})
