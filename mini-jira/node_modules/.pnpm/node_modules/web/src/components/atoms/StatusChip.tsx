import { Status } from '../../lib/types'

const STATUS_CSS: Record<Status, string> = {
  [Status.TODO]:        'todo',
  [Status.IN_PROGRESS]: 'progress',
  [Status.DONE]:        'done',
}

const STATUS_LABEL: Record<Status, string> = {
  [Status.TODO]:        'Por hacer',
  [Status.IN_PROGRESS]: 'En progreso',
  [Status.DONE]:        'Listo',
}

interface StatusChipProps {
  status: Status
}

export function StatusChip({ status }: StatusChipProps) {
  const css = STATUS_CSS[status]
  return (
    <span className={`chip ${css}`}>
      <span className={`dot ${css}`} />
      {STATUS_LABEL[status]}
    </span>
  )
}
