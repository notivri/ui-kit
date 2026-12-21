import { DemoPage, DemoSection, DemoRow } from './DemoBlock'
import styles from '../components/ui/Dropdown.module.css'

function MenuPreview({ label, children, align = 'start' }) {
  return (
    <div className={styles.root} data-align={align} style={{ minHeight: 220 }}>
      <button type="button" className={styles.trigger} aria-haspopup="menu" aria-expanded="true">
        {label}
        <svg className={`${styles.chevron} ${styles.chevronOpen}`} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m7 9 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div role="menu" className={styles.menu} style={{ animation: 'none' }}>
        {children}
      </div>
    </div>
  )
}

function Item({ children, danger = false, disabled = false }) {
  return (
    <button type="button" role="menuitem" className={`${styles.item} ${danger ? styles.danger : ''}`} disabled={disabled}>
      {children}
    </button>
  )
}

export function DropdownPage() {
  return (
    <DemoPage title="Dropdown" description="Меню.">
      <DemoSection title="Примеры">
        <DemoRow>
          <MenuPreview label="Кнопка">
            <Item>Иван Иванов</Item>
            <Item>Иван Иванов</Item>
            <Item>Иван Иванов</Item>
          </MenuPreview>

          <MenuPreview label="Кнопка">
            <div className={styles.label}>999999</div>
            <Item>Иван Иванов</Item>
            <Item>Иван Иванов</Item>
            <Item>Иван Иванов</Item>
            <div className={styles.separator} role="separator" />
            <div className={styles.label}>999999</div>
            <Item danger>Иван Иванов</Item>
          </MenuPreview>

          <MenuPreview label="Кнопка">
            <Item>Иван Иванов</Item>
            <Item disabled>Иван Иванов</Item>
            <Item>Иван Иванов</Item>
          </MenuPreview>
        </DemoRow>
      </DemoSection>
    </DemoPage>
  )
}
