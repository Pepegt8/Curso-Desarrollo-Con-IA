import type { Ticket } from '../../lib/types'
import { StatusChip } from '../atoms/StatusChip'
import { PriorityChip } from '../atoms/PriorityChip'
import { AvatarStack } from '../atoms/AvatarStack'
import { Badge } from '../atoms/Badge'

interface TicketCardProps {
  ticket: Ticket
  assigneeNames?: string[]
  tags?: string[]
  onClick?: () => void
}

export function TicketCard({ ticket, assigneeNames = [], tags = [], onClick }: TicketCardProps) {
  return (
    <div className="card" onClick={onClick} style={{ padding: '14px 16px', cursor: onClick ? 'pointer' : 'default' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <p style={{ margin: 0, fontSize: 13.5, fontWeight: 500, color: 'var(--text)', lineHeight: 1.4 }}>
            {ticket.title}
          </p>
          <PriorityChip priority={ticket.priority} />
        </div>

        {tags.length > 0 && (
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <StatusChip status={ticket.status} />
          {assigneeNames.length > 0 && <AvatarStack names={assigneeNames} size="sm" />}
        </div>
      </div>
    </div>
  )
}
