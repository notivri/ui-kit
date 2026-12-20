import { useId } from 'react'
import styles from './Input.module.css'
import { cx } from './cx'

export function Input({
  label,
  hint,
  error,
  prefix,
  suffix,
  size = 'md',
  className,
  id,
  disabled,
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
      <div className={cx(styles.control, styles[size], error && styles.error, prefix && styles.hasPrefix, suffix && styles.hasSuffix)}>
        {prefix && <span className={styles.affix}>{prefix}</span>}
        <input
          ref={ref}
          id={inputId}
          className={styles.input}
          disabled={disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={hintId}
          {...props}
        />
        {suffix && <span className={styles.affix}>{suffix}</span>}
      </div>
      {(error || hint) && (
        <p id={hintId} className={cx(styles.hint, error && styles.hintError)}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
