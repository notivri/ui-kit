import styles from './Badge.module.css'
import { cx } from './cx'

export function Badge({ variant = 'neutral', size = 'md', dot = false, className, children }) {
  return (
    <span className={cx(styles.badge, styles[variant], styles[size], className)}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  )
}
