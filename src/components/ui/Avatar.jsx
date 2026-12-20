import { useState } from 'react'
import styles from './Avatar.module.css'
import { cx } from './cx'

function getInitials(name) {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export function Avatar({ src, alt = '', name, size = 'md', className }) {
  const [failed, setFailed] = useState(false)
  const showImage = src && !failed

  return (
    <span className={cx(styles.avatar, styles[size], className)} title={name || alt}>
      {showImage ? (
        <img className={styles.image} src={src} alt={alt || name || ''} onError={() => setFailed(true)} />
      ) : (
        <span className={styles.fallback} aria-label={name || alt}>
          {getInitials(name || alt)}
        </span>
      )}
    </span>
  )
}

export function AvatarGroup({ children, max = 4, className }) {
  const items = Array.isArray(children) ? children : [children]
  const visible = items.slice(0, max)
  const rest = items.length - visible.length

  return (
    <div className={cx(styles.group, className)}>
      {visible}
      {rest > 0 && <span className={cx(styles.avatar, styles.md, styles.more)}>+{rest}</span>}
    </div>
  )
}
