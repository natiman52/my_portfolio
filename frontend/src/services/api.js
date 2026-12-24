import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
})

const cache = new Map()

function getErrorMessage(error) {
  if (error.response?.data?.detail) return error.response.data.detail
  if (error.response?.status) return `Request failed with status ${error.response.status}`
  if (error.code === 'ECONNABORTED') return 'The request timed out. Please try again.'
  if (error.message === 'Network Error') return 'Unable to reach the server. Check your connection and try again.'
  return error.message || 'Something went wrong while loading data.'
}

async function request(path, { cacheKey, ...config } = {}) {
  if (cacheKey && cache.has(cacheKey)) {
    return cache.get(cacheKey)
  }

  try {
    const response = await api.get(path, config)
    if (cacheKey) cache.set(cacheKey, response.data)
    return response.data
  } catch (error) {
    const wrapped = new Error(getErrorMessage(error))
    wrapped.cause = error
    wrapped.status = error.response?.status
    throw wrapped
  }
}

export function clearApiCache() {
  cache.clear()
}

export function mediaUrl(path) {
  if (!path) return ''
  if (path.startsWith('/')) return path

  try {
    const url = new URL(path, window.location.origin)
    if (url.pathname.startsWith('/media/')) return url.pathname
    return path
  } catch {
    return path
  }
}

export const fetchTestimonials = () => request('/', { cacheKey: 'testimonials' })
export const fetchAbout = () => request('/about/', { cacheKey: 'about' })
export const fetchWorks = () => request('/work/', { cacheKey: 'works' })
export const fetchSkills = () => request('/skill/', { cacheKey: 'skills' })
export const fetchBrands = () => request('/brand/', { cacheKey: 'brands' })
export const fetchCategories = () => request('/category/', { cacheKey: 'categories' })
export const fetchMockups = (placement) =>
  request('/mockup/', {
    cacheKey: placement ? `mockups:${placement}` : 'mockups',
    params: placement ? { placement } : undefined,
  })
export const fetchExperience = () => request('/work-experiance/', { cacheKey: 'experience' })

export async function fetchPortfolio() {
  const [about, works, skills, categories, mockups, brands, testimonials, experience] =
    await Promise.all([
      fetchAbout(),
      fetchWorks(),
      fetchSkills(),
      fetchCategories(),
      fetchMockups(),
      fetchBrands(),
      fetchTestimonials(),
      fetchExperience(),
    ])

  return { about, works, skills, categories, mockups, brands, testimonials, experience }
}

export async function sendContact(payload) {
  try {
    const response = await api.post('/contact/', payload)
    return response.data
  } catch (error) {
    const wrapped = new Error(getErrorMessage(error))
    wrapped.cause = error
    wrapped.status = error.response?.status
    throw wrapped
  }
}

export default api
