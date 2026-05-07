import React from 'react'

interface BtnProps {
  variant?: 'primary' | 'ghost' | 'danger'
  size?: 'sm' | 'icon'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function Btn({
  variant,
  size,
  type = 'button',
  disabled,
  onClick,
  children,
  className = '',
  style,
}: BtnProps) {
  const classes = ['btn', variant, size, className].filter(Boolean).join(' ')
  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} style={style}>
      {children}
    </button>
  )
}
