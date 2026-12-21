import { Button, Input, Select } from '../components/ui'
import { DemoPage, DemoSection, DemoStack } from './DemoBlock'
import styles from '../components/ui/Modal.module.css'

function ModalPreview({ size = 'md', title, description, children, footer }) {
  return (
    <div className={`${styles.panel} ${styles[size]}`} style={{ maxHeight: 'none', animation: 'none' }}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.title}>{title}</div>
          {description && <div className={styles.description}>{description}</div>}
        </div>
        <button type="button" className={styles.close} aria-label="Закрыть">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  )
}

export function ModalPage() {
  return (
    <DemoPage title="Modal" description="Модальные окна.">
      <DemoSection title="Пример">
        <DemoStack>
          <ModalPreview
            size="md"
            title="Иван Иванов"
            description="999999"
            footer={
              <>
                <Button variant="ghost">Кнопка</Button>
                <Button>Кнопка</Button>
              </>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Input label="Имя" defaultValue="Иван Иванов" />
              <Input label="Почта" type="email" defaultValue="ivan@example.com" />
              <Select
                label="Выбор"
                defaultValue="1"
                options={[
                  { value: '1', label: 'Иван Иванов' },
                  { value: '2', label: 'Иван Иванов' },
                  { value: '3', label: 'Иван Иванов' },
                ]}
              />
            </div>
          </ModalPreview>
        </DemoStack>
      </DemoSection>

      <DemoSection title="Подтверждение">
        <DemoStack>
          <ModalPreview
            size="sm"
            title="Иван Иванов"
            description="999999"
            footer={
              <>
                <Button variant="ghost">Кнопка</Button>
                <Button variant="danger">Удалить</Button>
              </>
            }
          >
            <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>999999</div>
          </ModalPreview>
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
