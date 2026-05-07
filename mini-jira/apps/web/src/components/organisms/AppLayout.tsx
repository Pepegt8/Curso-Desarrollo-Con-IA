import React from 'react'

interface AppLayoutProps {
  topbar?: React.ReactNode
  sidebar?: React.ReactNode
  children: React.ReactNode
}

export function AppLayout({ topbar, sidebar, children }: AppLayoutProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg)' }}>
      {topbar}
      <div className="main">
        {sidebar}
        <div className="content">
          {children}
        </div>
      </div>
    </div>
  )
}
