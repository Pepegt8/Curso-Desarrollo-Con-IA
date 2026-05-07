import { getInitials, avatarColorClass } from '../../lib/utils'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ name, size = 'md', className = '' }: AvatarProps) {
  const sizeClass = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : ''
  const colorClass = avatarColorClass(name)
  return (
    <div className={`avatar ${colorClass} ${sizeClass} ${className}`.trim()}>
      {getInitials(name)}
    </div>
  )
}
