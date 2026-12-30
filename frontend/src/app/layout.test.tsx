import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../App'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('App layout', () => {
  it('shows the two navigation links and opens the small-screen drawer', async () => {
    const user = userEvent.setup()
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    })
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ status: 'ok' }), {
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    )
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    const navigation = screen.getByRole('navigation', { name: 'Điều hướng chính' })
    expect(within(navigation).getByRole('link', { name: 'Tổng quan' })).toBeInTheDocument()
    expect(within(navigation).getByRole('link', { name: 'Nhiệm vụ' })).toBeInTheDocument()
    expect(within(navigation).getAllByRole('link')).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: 'Mở menu' }))

    expect(screen.getByRole('button', { name: 'Đóng menu' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Đóng menu điều hướng' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Đóng ngăn điều hướng' }))
    expect(screen.getByRole('button', { name: 'Mở menu' })).toHaveAttribute('aria-expanded', 'false')

    await user.click(screen.getByRole('button', { name: 'Mở menu' }))
    await user.keyboard('{Escape}')

    expect(screen.getByRole('button', { name: 'Mở menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})
