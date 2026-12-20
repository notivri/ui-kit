import { useId } from 'react'
import styles from './Checkbox.module.css'
import { cx } from './cx'

export function Checkbox({ label, description, className, id, disabled, ref, ...props }) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <label className={cx(styles.root, disabled && styles.disabled, className)} htmlFor={inputId}>
      <span className={styles.controlWrap}>
        <input ref={ref} id={inputId} type="checkbox" className={styles.input} disabled={disabled} {...props} />
        <span className={styles.control} aria-hidden="true">
          <svg className={styles.check} width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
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
