import styles from './Skeleton.module.css'
import { cx } from './cx'

export function Skeleton({ width, height, radius, circle = false, className, style }) {
  return (
    <span
      className={cx(styles.skeleton, circle && styles.circle, className)}
      style={{ width, height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  )
}
