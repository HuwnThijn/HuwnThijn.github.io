import { ArrowRight, ListTodo } from 'lucide-react'
import { Link } from 'react-router-dom'

export function TasksPage() {
  return (
    <section aria-labelledby="page-title">
      <div className="page-heading">
        <p className="eyebrow">CÔNG VIỆC</p>
        <h1 id="page-title">Nhiệm vụ</h1>
        <p className="page-description">Danh sách nhiệm vụ cá nhân.</p>
      </div>

      <div className="empty-state">
        <span className="empty-state-icon" aria-hidden="true">
          <ListTodo size={26} strokeWidth={1.7} />
        </span>
        <h2>Chưa có nhiệm vụ</h2>
        <p>Task Manager sẽ được triển khai ở bước tiếp theo.</p>
        <Link className="button button--secondary" to="/">
          Về Tổng quan
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </section>
  )
}
