import { apiRequest } from '../../lib/api-client'

export type HealthResponse = {
  status: 'ok'
}

export function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/api/v1/health', { signal })
}
