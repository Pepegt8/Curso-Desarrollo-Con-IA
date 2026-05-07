import { Priority } from '../../lib/types'

const PRIORITY_CSS: Record<Priority, string> = {
  [Priority.HIGH]: 'high',
  [Priority.MED]:  'med',
  [Priority.LOW]:  'low',
}

const PRIORITY_LABEL: Record<Priority, string> = {
  [Priority.HIGH]: 'Alta',
  [Priority.MED]:  'Media',
  [Priority.LOW]:  'Baja',
}

interface PriorityChipProps {
  priority: Priority
}

export function PriorityChip({ priority }: PriorityChipProps) {
  const css = PRIORITY_CSS[priority]
  return (
    <span className={`chip ${css}`}>
      <span className={`dot ${css}`} />
      {PRIORITY_LABEL[priority]}
    </span>
  )
}
