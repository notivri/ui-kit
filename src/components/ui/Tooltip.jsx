import { useId, useState } from 'react'
import styles from './Tooltip.module.css'
import { cx } from './cx'

export function Tooltip({ content, children, side = 'top', className }) {
  const id = useId()
  const [open, setOpen] = useState(false)

  return (
    <span
      className={cx(styles.root, className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-describedby={open ? id : undefined}
    >
      {children}
      {open && (
        <span id={id} role="tooltip" className={cx(styles.tooltip, styles[side])}>
          {content}
        </span>
      )}
    </span>
  )
}
