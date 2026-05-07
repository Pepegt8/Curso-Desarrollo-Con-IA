import type { Project } from '../../lib/types'
import { AvatarStack } from '../atoms/AvatarStack'
import { Badge } from '../atoms/Badge'

interface ProjectCardProps {
  project: Project
  memberNames?: string[]
  ticketCount?: number
  onClick?: () => void
}

export function ProjectCard({ project, memberNames = [], ticketCount, onClick }: ProjectCardProps) {
  return (
    <div
      className="card"
      onClick={onClick}
      style={{ padding: '18px 20px', cursor: onClick ? 'pointer' : 'default', display: 'flex', flexDirection: 'column', gap: 12 }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>
          {project.name}
        </h3>
        {ticketCount !== undefined && <Badge>{ticketCount} tickets</Badge>}
      </div>

      {project.description && (
        <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>
          {project.description}
        </p>
      )}

      {memberNames.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AvatarStack names={memberNames} size="sm" max={5} />
          <span style={{ fontSize: 12, color: 'var(--subtle)' }}>
            {memberNames.length} {memberNames.length === 1 ? 'miembro' : 'miembros'}
          </span>
        </div>
      )}
    </div>
  )
}
