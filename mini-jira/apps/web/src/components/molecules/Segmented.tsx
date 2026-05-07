import React from 'react'

interface SegmentedOption {
  value: string
  label: string
  icon?: React.ReactNode
}

interface SegmentedProps {
  value: string
  onChange: (value: string) => void
  options: SegmentedOption[]
}

export function Segmented({ value, onChange, options }: SegmentedProps) {
  return (
    <div
      className="nav"
      style={{ display: 'flex', background: 'var(--surface-2)', padding: 3, borderRadius: 8, gap: 2 }}
    >
      {options.map(o => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          style={{
            border: 'none',
            background: value === o.value ? 'var(--surface)' : 'transparent',
            padding: '5px 12px',
            fontSize: 12.5,
            fontWeight: 500,
            color: value === o.value ? 'var(--text)' : 'var(--muted)',
            borderRadius: 5,
            boxShadow: value === o.value ? 'var(--shadow-1)' : 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  )
}
