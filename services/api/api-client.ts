import axios from 'axios'
import { API_ROUTES } from './routes.api'
import type { AxiosError, AxiosInstance } from 'axios'
import type { ApiResponse, AuthResponse } from './types'
import { getStorage, removeStorage, setStorage } from '@/lib/storage'

/**
 * Get stored auth token
 */
async function getToken(): Promise<string | null> {
  return getStorage('token')
}

/**
 * Set auth token
 */
export async function setToken(token: string): Promise<void> {
  await setStorage('token', token)
}

/**
 * Remove auth token
 */
export async function removeToken(): Promise<void> {
  await removeStorage('token')
}

/**
 * Create axios instance with base configuration
 */
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_ROUTES.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

/**
 * Request interceptor to add Authorization header
 */
axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

/**
 * Response interceptor for error handling
 */
axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  },
)

/**
 * Base API client using axios
 */
async function apiClient<T = unknown>(
  endpoint: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
    body?: unknown
    headers?: Record<string, string>
    params?: Record<string, unknown>
  } = {},
): Promise<ApiResponse<T>> {
  try {
    const response = await axiosInstance.request<ApiResponse<T>>({
      url: endpoint,
      method: options.method || 'GET',
      data: options.body,
      headers: options.headers,
      params: options.params,
    })
    return { data: response.data.data }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{
        message?: string
        error?: string
        errors?: Record<string, Array<string>>
      }>
      console.log({ status: axiosError.response?.status })

      // handle refresh token if status is 401
      if (axiosError.response?.status === 401) {
        const response = await post<AuthResponse>(API_ROUTES.USER.REFRESH_TOKEN)

        if (response.data) {
          await setToken(response.data.accessToken)
          return apiClient<T>(endpoint, {
            method: options.method || 'GET',
            body: options.body,
            headers: options.headers,
            params: options.params,
          })
        }
      } else {
        throw new Error(axiosError.message || 'Request failed')
      }
    }

    throw new Error('Network error occurred')
  }
}

/**
 * GET request
 */
export async function get<T = unknown>(
  endpoint: string,
  params?: Record<string, unknown>,
): Promise<ApiResponse<T>> {
  return apiClient<T>(endpoint, { method: 'GET', params })
}

/**
 * POST request
 */
export async function post<T = unknown>(
  endpoint: string,
  body?: unknown,
): Promise<ApiResponse<T>> {
  return apiClient<T>(endpoint, {
    method: 'POST',
    body,
  })
}

/**
 * PUT request
 */
export async function put<T = unknown>(
  endpoint: string,
  body?: unknown,
): Promise<ApiResponse<T>> {
  return apiClient<T>(endpoint, {
    method: 'PUT',
    body,
  })
}

/**
 * DELETE request
 */
export async function del<T = unknown>(
  endpoint: string,
): Promise<ApiResponse<T>> {
  return apiClient<T>(endpoint, { method: 'DELETE' })
}
