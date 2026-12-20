import { createContext, useContext, useId, useMemo, useState } from 'react'
import styles from './Tabs.module.css'
import { cx } from './cx'

const TabsContext = createContext(null)

export function Tabs({ defaultValue, value, onValueChange, children, className }) {
  const [internal, setInternal] = useState(defaultValue)
  const active = value !== undefined ? value : internal
  const baseId = useId()

  const setActive = (next) => {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const ctx = useMemo(() => ({ active, setActive, baseId }), [active, baseId])

  return (
    <TabsContext.Provider value={ctx}>
      <div className={cx(styles.tabs, className)}>{children}</div>
    </TabsContext.Provider>
  )
}

export function TabsList({ children, className }) {
  return (
    <div className={cx(styles.list, className)} role="tablist">
      {children}
    </div>
  )
}

export function TabsTrigger({ value, children, className }) {
  const { active, setActive, baseId } = useContext(TabsContext)
  const selected = active === value
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      className={cx(styles.trigger, selected && styles.active, className)}
      onClick={() => setActive(value)}
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, children, className }) {
  const { active, baseId } = useContext(TabsContext)
  if (active !== value) return null
  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className={cx(styles.content, className)}
      tabIndex={0}
    >
      {children}
    </div>
  )
}
