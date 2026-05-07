import React from 'react'
import { Link } from 'react-router-dom'
import { Icons } from '../atoms/Icon'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface TopBarProps {
  breadcrumbs?: BreadcrumbItem[]
  actions?: React.ReactNode
  children?: React.ReactNode
}

export function TopBar({ breadcrumbs = [], actions, children }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">m</div>
        MiniJira
      </div>

      {breadcrumbs.length > 0 && (
        <nav className="crumbs">
          {breadcrumbs.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="sep"><Icons.ChevRight size={12} /></span>}
              {crumb.href && i < breadcrumbs.length - 1 ? (
                <Link to={crumb.href}>{crumb.label}</Link>
              ) : (
                <span className={i === breadcrumbs.length - 1 ? 'current' : ''}>{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      <div className="spacer" />

      {children}

      {actions && <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{actions}</div>}
    </header>
  )
}
