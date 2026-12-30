export type ApiErrorFields = Record<string, unknown> | null

type ApiErrorEnvelope = {
  error: {
    code: string
    message: string
    fields: ApiErrorFields
  }
}

export class ApiError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly fields: ApiErrorFields,
    readonly status: number | null,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isApiErrorEnvelope(value: unknown): value is ApiErrorEnvelope {
  if (!isRecord(value) || !isRecord(value.error)) {
    return false
  }

  const { code, message, fields } = value.error
  return (
    typeof code === 'string' &&
    typeof message === 'string' &&
    (fields === null || isRecord(fields))
  )
}

function isJsonContentType(contentType: string | null): boolean {
  return contentType !== null && /^application\/(?:[\w.-]+\+)?json(?:\s*;|$)/i.test(contentType)
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json')
  }

  let response: Response
  try {
    response = await fetch(path, { ...init, headers })
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }
    throw new ApiError('NETWORK_ERROR', 'Không thể kết nối đến máy chủ.', null, null)
  }

  if (!isJsonContentType(response.headers.get('content-type'))) {
    throw new ApiError(
      'INVALID_RESPONSE',
      'Máy chủ trả về phản hồi không phải JSON.',
      null,
      response.status,
    )
  }

  let payload: unknown
  try {
    payload = await response.json()
  } catch {
    throw new ApiError('INVALID_RESPONSE', 'Phản hồi JSON từ máy chủ không hợp lệ.', null, response.status)
  }

  if (!response.ok) {
    if (isApiErrorEnvelope(payload)) {
      throw new ApiError(
        payload.error.code,
        payload.error.message,
        payload.error.fields,
        response.status,
      )
    }
    throw new ApiError(
      'HTTP_ERROR',
      `Yêu cầu thất bại (${response.status}).`,
      null,
      response.status,
    )
  }

  return payload as T
}
