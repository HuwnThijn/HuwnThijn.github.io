import { ArrowRight, LayoutDashboard } from 'lucide-react'
import { Link } from 'react-router-dom'

export function DashboardPage() {
  return (
    <section aria-labelledby="page-title">
      <div className="page-heading">
        <p className="eyebrow">TỔNG QUAN</p>
        <h1 id="page-title">Tổng quan</h1>
        <p className="page-description">Tóm tắt công việc cá nhân của bạn.</p>
      </div>

      <div className="empty-state">
        <span className="empty-state-icon" aria-hidden="true">
          <LayoutDashboard size={26} strokeWidth={1.7} />
        </span>
        <h2>Chưa có dữ liệu tổng quan</h2>
        <p>Dữ liệu từ nhiệm vụ sẽ được tổng hợp tại đây khi tính năng được triển khai.</p>
        <Link className="button button--secondary" to="/tasks">
          Xem nhiệm vụ
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </section>
  )
}
