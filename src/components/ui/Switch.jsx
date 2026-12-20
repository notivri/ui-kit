import { useId } from 'react'
import styles from './Switch.module.css'
import { cx } from './cx'

export function Switch({ label, description, className, id, disabled, ref, ...props }) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <label className={cx(styles.root, disabled && styles.disabled, className)} htmlFor={inputId}>
      <span className={styles.controlWrap}>
        <input ref={ref} id={inputId} type="checkbox" role="switch" className={styles.input} disabled={disabled} {...props} />
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb} />
        </span>
      </span>
      {(label || description) && (
        <span className={styles.text}>
          {label && <span className={styles.label}>{label}</span>}
          {description && <span className={styles.description}>{description}</span>}
        </span>
      )}
    </label>
  )
}
