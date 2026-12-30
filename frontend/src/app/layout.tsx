import { LayoutDashboard, ListTodo, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { BackendStatus } from '../features/health/backend-status'

const navigationItems = [
  { label: 'Tổng quan', to: '/', Icon: LayoutDashboard, end: true },
  { label: 'Nhiệm vụ', to: '/tasks', Icon: ListTodo, end: false },
]

export function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <div className="app-shell min-h-screen bg-background text-foreground">
      <aside className={`sidebar${isMenuOpen ? ' sidebar--open' : ''}`}>
        <div className="sidebar-header">
          <Link className="brand" onClick={closeMenu} to="/">
            <span className="brand-mark" aria-hidden="true">
              D
            </span>
            <span className="brand-copy">
              <strong>DÂN LÀNG OS</strong>
              <span>KHÔNG GIAN CÁ NHÂN</span>
            </span>
          </Link>
          {isMenuOpen && (
            <button
              aria-label="Đóng ngăn điều hướng"
              className="sidebar-close"
              onClick={closeMenu}
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </button>
          )}
        </div>

        <nav aria-label="Điều hướng chính" className="primary-navigation">
          <span className="navigation-label">KHÔNG GIAN</span>
          {navigationItems.map(({ label, to, Icon, end }) => (
            <NavLink
              className={({ isActive }) =>
                `navigation-link${isActive ? ' navigation-link--active' : ''}`
              }
              end={end}
              key={to}
              onClick={closeMenu}
              to={to}
            >
              <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <BackendStatus />
        <div className="sidebar-footer">PHIÊN BẢN KHỞI TẠO</div>
      </aside>

      {isMenuOpen && (
        <button
          aria-label="Đóng menu điều hướng"
          className="drawer-backdrop"
          onClick={closeMenu}
          type="button"
        />
      )}

      <div className="workspace">
        <header className="topbar">
          <button
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
            className="menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            type="button"
          >
            {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
          <span className="topbar-label">KHÔNG GIAN QUẢN LÝ CÁ NHÂN</span>
        </header>

        <main className="page-content" id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
