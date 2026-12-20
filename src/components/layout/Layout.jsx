import { NavLink, Outlet } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import styles from './Layout.module.css'
import { cx } from '../ui/cx'

const items = [
  { to: '/button', label: 'Button' },
  { to: '/input', label: 'Input' },
  { to: '/select', label: 'Select' },
  { to: '/checkbox', label: 'Checkbox' },
  { to: '/switch', label: 'Switch' },
  { to: '/badge', label: 'Badge' },
  { to: '/avatar', label: 'Avatar' },
  { to: '/card', label: 'Card' },
  { to: '/alert', label: 'Alert' },
  { to: '/progress', label: 'Progress' },
  { to: '/skeleton', label: 'Skeleton' },
  { to: '/tabs', label: 'Tabs' },
  { to: '/accordion', label: 'Accordion' },
  { to: '/modal', label: 'Modal' },
  { to: '/table', label: 'Table' },
  { to: '/dropdown', label: 'Dropdown' },
  { to: '/tooltip', label: 'Tooltip' },
  { to: '/toast', label: 'Toast' },
]

export function Layout() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>ui-kit</div>
        <nav className={styles.nav} aria-label="Components">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cx(styles.link, isActive && styles.active)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.topbarInner}>
            <span className={styles.topbarTitle}>ui-kit</span>
            <button type="button" className={styles.themeButton} onClick={toggleTheme}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </header>
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
