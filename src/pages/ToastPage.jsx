import { DemoPage, DemoSection, DemoStack } from './DemoBlock'
import styles from '../context/Toast.module.css'

const items = [
  { variant: 'success', title: 'Иван Иванов', message: '999999' },
  { variant: 'error', title: 'Иван Иванов', message: '999999' },
  { variant: 'warning', title: 'Иван Иванов', message: '999999' },
  { variant: 'info', title: 'Иван Иванов', message: '999999' },
]

const icons = {
  success: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  error: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 9l6 6m0-6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  warning: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10.3 4.5a2 2 0 0 1 3.4 0l7.4 12.8a2 2 0 0 1-1.7 3H4.6a2 2 0 0 1-1.7-3l7.4-12.8Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 9v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="16.5" r="0.9" fill="currentColor" />
    </svg>
  ),
  info: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 10.5v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="7.5" r="0.9" fill="currentColor" />
    </svg>
  ),
}

function ToastPreview({ variant, title, message }) {
  return (
    <div className={`${styles.toast} ${styles[variant]}`} style={{ pointerEvents: 'auto', animation: 'none', maxWidth: 360, width: '100%' }}>
      <span className={styles.icon}>{icons[variant]}</span>
      <div className={styles.body}>
        {title && <div className={styles.title}>{title}</div>}
        {message && <div className={styles.message}>{message}</div>}
      </div>
      <button type="button" className={styles.close} aria-label="Закрыть">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

export function ToastPage() {
  return (
    <DemoPage title="Toast" description="Уведомления.">
      <DemoSection title="Варианты">
        <DemoStack>
          {items.map((item) => (
            <ToastPreview key={item.variant} {...item} />
          ))}
        </DemoStack>
      </DemoSection>

      <DemoSection title="Только заголовок">
        <DemoStack>
          <ToastPreview variant="success" title="Иван Иванов" />
          <ToastPreview variant="info" title="Иван Иванов" />
        </DemoStack>
      </DemoSection>

      <DemoSection title="Пример">
        <DemoStack>
          <ToastPreview variant="warning" title="Иван Иванов" message="999999 999999 999999" />
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
