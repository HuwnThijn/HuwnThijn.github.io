import { useQuery } from '@tanstack/react-query'
import { CircleCheck, CircleX, LoaderCircle, RotateCw } from 'lucide-react'
import { getHealth } from './api'

export function BackendStatus() {
  const healthQuery = useQuery({
    queryKey: ['health'],
    queryFn: ({ signal }) => getHealth(signal),
    retry: false,
    refetchInterval: 30_000,
  })

  if (healthQuery.isPending) {
    return (
      <div aria-live="polite" className="backend-status" role="status">
        <LoaderCircle aria-hidden="true" className="backend-status-icon backend-status-icon--loading" size={18} />
        <span>Đang kiểm tra backend</span>
      </div>
    )
  }

  if (healthQuery.isError) {
    return (
      <div aria-live="polite" className="backend-status backend-status--error" role="status">
        <CircleX aria-hidden="true" className="backend-status-icon" size={18} />
        <span>Mất kết nối</span>
        <button
          aria-label="Thử kết nối lại với backend"
          className="backend-status-retry"
          onClick={() => void healthQuery.refetch()}
          type="button"
        >
          <RotateCw aria-hidden="true" size={16} />
          <span>Thử lại</span>
        </button>
      </div>
    )
  }

  return (
    <div aria-live="polite" className="backend-status backend-status--online" role="status">
      <CircleCheck aria-hidden="true" className="backend-status-icon" size={18} />
      <span>Backend hoạt động</span>
    </div>
  )
}
