import React from 'react'
import { NavLink } from 'react-router-dom'
import { Icons } from '../atoms/Icon'

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  count?: number
  href: string
}

const DEFAULT_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Proyectos',  icon: <Icons.Folder size={15} />,    href: '/projects' },
  { id: 'board',    label: 'Tablero',    icon: <Icons.Board size={15} />,      href: '/board' },
  { id: 'dashboard',label: 'Dashboard', icon: <Icons.Dashboard size={15} />,  href: '/dashboard' },
  { id: 'archived', label: 'Archivados', icon: <Icons.Archive size={15} />,   href: '/archived' },
]

interface SideBarProps {
  items?: NavItem[]
  onNavigate?: (href: string) => void
}

export function SideBar({ items = DEFAULT_ITEMS, onNavigate }: SideBarProps) {
  return (
    <aside className="sidebar">
      <div>
        <p className="group-label">Navegación</p>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map(item => (
            <NavLink
              key={item.id}
              to={item.href}
              onClick={() => onNavigate?.(item.href)}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: 'inherit' }}
            >
              {item.icon}
              {item.label}
              {item.count !== undefined && (
                <span className="count">{item.count}</span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  )
}
