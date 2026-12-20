import styles from './Progress.module.css'
import { cx } from './cx'

export function Progress({ value = 0, max = 100, label, showValue = false, size = 'md', variant = 'primary', className }) {
  const safeMax = max <= 0 ? 100 : max
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100))

  return (
    <div className={cx(styles.root, className)}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && <span className={styles.value}>{Math.round(percent)}%</span>}
        </div>
      )}
      <div className={cx(styles.track, styles[size])} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={safeMax}>
        <div className={cx(styles.bar, styles[variant])} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
