import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import styles from './Dropdown.module.css'
import { cx } from './cx'

const DropdownContext = createContext(null)

export function Dropdown({ children, align = 'start', className }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <DropdownContext.Provider value={{ open, setOpen, id }}>
      <div ref={rootRef} className={cx(styles.root, className)} data-align={align}>
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

export function DropdownTrigger({ children, className }) {
  const { open, setOpen, id } = useContext(DropdownContext)
  return (
    <button
      type="button"
      className={cx(styles.trigger, className)}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={id}
      onClick={() => setOpen((v) => !v)}
    >
      {children}
      <svg className={cx(styles.chevron, open && styles.chevronOpen)} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m7 9 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export function DropdownMenu({ children, className }) {
  const { open, id } = useContext(DropdownContext)
  if (!open) return null
  return (
    <div id={id} role="menu" className={cx(styles.menu, className)}>
      {children}
    </div>
  )
}

export function DropdownItem({ children, className, danger = false, onClick, disabled = false }) {
  const { setOpen } = useContext(DropdownContext)
  return (
    <button
      type="button"
      role="menuitem"
      className={cx(styles.item, danger && styles.danger, className)}
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e)
        setOpen(false)
      }}
    >
      {children}
    </button>
  )
}

export function DropdownLabel({ children, className }) {
  return <div className={cx(styles.label, className)}>{children}</div>
}

export function DropdownSeparator() {
  return <div className={styles.separator} role="separator" />
}
