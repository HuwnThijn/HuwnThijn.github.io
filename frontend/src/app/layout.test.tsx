import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('App layout', () => {
  it('shows the two navigation links and opens the small-screen drawer', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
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
