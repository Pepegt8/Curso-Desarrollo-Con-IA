interface FilterPillProps {
  label: string
  active?: boolean
  count?: number
  onClick?: () => void
}

export function FilterPill({ label, active = false, count, onClick }: FilterPillProps) {
  return (
    <button
      onClick={onClick}
      className="btn ghost sm"
      style={{
        color: active ? 'var(--accent)' : 'var(--muted)',
        background: active ? 'var(--accent-soft)' : 'transparent',
        border: active ? '1px solid var(--accent)' : '1px solid var(--border)',
      }}
    >
      {label}
      {count !== undefined && (
        <span style={{ marginLeft: 4, fontSize: 11, color: active ? 'var(--accent)' : 'var(--subtle)' }}>
          {count}
        </span>
      )}
    </button>
  )
}
