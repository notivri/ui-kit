import { createContext, useContext, useId, useState } from 'react'
import styles from './Accordion.module.css'
import { cx } from './cx'

const AccordionContext = createContext(null)
const ItemContext = createContext(null)

export function Accordion({ type = 'single', defaultValue, className, children }) {
  const initial = defaultValue ? (Array.isArray(defaultValue) ? defaultValue : [defaultValue]) : []
  const [openItems, setOpenItems] = useState(initial)

  const toggle = (value) => {
    setOpenItems((prev) => {
      const isOpen = prev.includes(value)
      if (type === 'single') return isOpen ? [] : [value]
      return isOpen ? prev.filter((v) => v !== value) : [...prev, value]
    })
  }

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className={cx(styles.accordion, className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

export function AccordionItem({ value, className, children }) {
  const { openItems } = useContext(AccordionContext)
  const isOpen = openItems.includes(value)
  const baseId = useId()
  return (
    <ItemContext.Provider value={{ value, isOpen, baseId }}>
      <div className={cx(styles.item, isOpen && styles.open, className)}>{children}</div>
    </ItemContext.Provider>
  )
}

export function AccordionTrigger({ className, children }) {
  const { toggle } = useContext(AccordionContext)
  const { value, isOpen, baseId } = useContext(ItemContext)
  return (
    <button
      type="button"
      id={`${baseId}-trigger`}
      aria-expanded={isOpen}
      aria-controls={`${baseId}-content`}
      className={cx(styles.trigger, className)}
      onClick={() => toggle(value)}
    >
      <span className={styles.triggerLabel}>{children}</span>
      <svg className={cx(styles.chevron, isOpen && styles.chevronOpen)} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m7 9 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export function AccordionContent({ className, children }) {
  const { isOpen, baseId } = useContext(ItemContext)
  return (
    <div
      id={`${baseId}-content`}
      role="region"
      aria-labelledby={`${baseId}-trigger`}
      className={cx(styles.content, isOpen && styles.contentOpen, className)}
      hidden={!isOpen}
    >
      <div className={styles.contentInner}>{children}</div>
    </div>
  )
}
