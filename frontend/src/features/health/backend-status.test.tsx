import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { BackendStatus } from './backend-status'

function createHealthResponse(): Response {
  return new Response(JSON.stringify({ status: 'ok' }), {
    headers: { 'Content-Type': 'application/json' },
  })
}

function renderBackendStatus() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { gcTime: 0, retry: false } },
  })
  return render(
    <QueryClientProvider client={queryClient}>
      <BackendStatus />
    </QueryClientProvider>,
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('BackendStatus', () => {
  it('shows checking first and then the online state', async () => {
    let resolveRequest: (response: Response) => void = () => {
      throw new Error('Request was not initialized.')
    }
    const pendingRequest = new Promise<Response>((resolve) => {
      resolveRequest = resolve
    })
    const fetchMock = vi.fn(() => pendingRequest)
    vi.stubGlobal('fetch', fetchMock)

    renderBackendStatus()

    expect(screen.getByRole('status')).toHaveTextContent('Đang kiểm tra backend')
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/health', expect.any(Object))

    resolveRequest(createHealthResponse())

    expect(await screen.findByText('Backend hoạt động')).toBeInTheDocument()
  })

  it('shows offline and lets the user retry the request', async () => {
    const user = userEvent.setup()
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(createHealthResponse())
    vi.stubGlobal('fetch', fetchMock)

    renderBackendStatus()

    expect(await screen.findByText('Mất kết nối')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Thử kết nối lại với backend' }))

    expect(await screen.findByText('Backend hoạt động')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
