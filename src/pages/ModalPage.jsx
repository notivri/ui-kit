import { useState } from 'react'
import { Button, Input, Modal, Select } from '../components/ui'
import { DemoPage, DemoSection, DemoRow } from './DemoBlock'

export function ModalPage() {
  const [open, setOpen] = useState(false)
  const [size, setSize] = useState('md')
  const [confirmOpen, setConfirmOpen] = useState(false)

  const openWithSize = (next) => {
    setSize(next)
    setOpen(true)
  }

  return (
    <DemoPage title="Modal" description="Модальные окна.">
      <DemoSection title="Базовое">
        <DemoRow>
          <Button onClick={() => setOpen(true)}>Открыть</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Размеры">
        <DemoRow>
          <Button variant="secondary" onClick={() => openWithSize('sm')}>Маленький</Button>
          <Button variant="secondary" onClick={() => openWithSize('md')}>Средний</Button>
          <Button variant="secondary" onClick={() => openWithSize('lg')}>Большой</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Подтверждение">
        <DemoRow>
          <Button variant="danger" onClick={() => setConfirmOpen(true)}>Удалить</Button>
        </DemoRow>
      </DemoSection>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        size={size}
        title="Иван Иванов"
        description="999999"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Кнопка</Button>
            <Button onClick={() => setOpen(false)}>Кнопка</Button>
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
      </Modal>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        size="sm"
        title="Иван Иванов"
        description="999999"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>Кнопка</Button>
            <Button variant="danger" onClick={() => setConfirmOpen(false)}>Удалить</Button>
          </>
        }
      >
        <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>999999</div>
      </Modal>
    </DemoPage>
  )
}
