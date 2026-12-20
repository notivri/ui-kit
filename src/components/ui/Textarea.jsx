import { useId } from 'react'
import styles from './Textarea.module.css'
import { cx } from './cx'

export function Textarea({
  label,
  hint,
  error,
  className,
  id,
  disabled,
  rows = 4,
  ref,
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const hintId = hint || error ? `${inputId}-hint` : undefined

  return (
    <div className={cx(styles.field, disabled && styles.disabled, className)}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        className={cx(styles.textarea, error && styles.error)}
        disabled={disabled}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={hintId}
        {...props}
      />
      {(error || hint) && (
        <p id={hintId} className={cx(styles.hint, error && styles.hintError)}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
