import { useId } from 'react'
import styles from './Select.module.css'
import { cx } from './cx'

export function Select({
  label,
  hint,
  error,
  options = [],
  placeholder,
  size = 'md',
  className,
  id,
  disabled,
  ref,
  children,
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
      <div className={cx(styles.control, styles[size], error && styles.error)}>
        <select
          ref={ref}
          id={inputId}
          className={styles.select}
          disabled={disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={hintId}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.length > 0
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <span className={styles.arrow} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="m7 9 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {(error || hint) && (
        <p id={hintId} className={cx(styles.hint, error && styles.hintError)}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
