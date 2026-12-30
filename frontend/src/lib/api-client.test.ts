import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, apiRequest } from './api-client'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('apiRequest', () => {
  it('preserves the API error envelope', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            error: {
              code: 'VALIDATION_ERROR',
              message: 'Dữ liệu không hợp lệ.',
              fields: { title: ['Bắt buộc.'] },
            },
          }),
          {
            status: 422,
            headers: { 'Content-Type': 'application/json' },
          },
        ),
      ),
    )

    await expect(apiRequest('/api/v1/health')).rejects.toMatchObject({
      name: 'ApiError',
      code: 'VALIDATION_ERROR',
      message: 'Dữ liệu không hợp lệ.',
      fields: { title: ['Bắt buộc.'] },
      status: 422,
    })
  })

  it('reports network failures as ApiError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    const request = apiRequest('/api/v1/health')
    await expect(request).rejects.toBeInstanceOf(ApiError)
    await expect(request).rejects.toMatchObject({
      code: 'NETWORK_ERROR',
      message: 'Không thể kết nối đến máy chủ.',
    })
  })

  it('reports non-JSON responses as ApiError', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response('<html>Unavailable</html>', {
          status: 503,
          headers: { 'Content-Type': 'text/html' },
        }),
      ),
    )

    await expect(apiRequest('/api/v1/health')).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
      message: 'Máy chủ trả về phản hồi không phải JSON.',
      status: 503,
    })
  })
})
