import { useState } from 'react'
import { Alert } from '../components/ui'
import { DemoPage, DemoSection, DemoStack } from './DemoBlock'

export function AlertPage() {
  const [show, setShow] = useState(true)

  return (
    <DemoPage title="Alert" description="Сообщения.">
      <DemoSection title="Варианты">
        <DemoStack>
          <div style={{ width: '100%' }}><Alert variant="info" title="Иван Иванов">999999</Alert></div>
          <div style={{ width: '100%' }}><Alert variant="success" title="Иван Иванов">999999</Alert></div>
          <div style={{ width: '100%' }}><Alert variant="warning" title="Иван Иванов">999999</Alert></div>
          <div style={{ width: '100%' }}><Alert variant="danger" title="Иван Иванов">999999</Alert></div>
        </DemoStack>
      </DemoSection>

      <DemoSection title="Только заголовок">
        <DemoStack>
          <div style={{ width: '100%' }}><Alert variant="info" title="Иван Иванов" /></div>
          <div style={{ width: '100%' }}><Alert variant="success" title="Иван Иванов" /></div>
        </DemoStack>
      </DemoSection>

      <DemoSection title="Закрываемый">
        <DemoStack>
          {show ? (
            <div style={{ width: '100%' }}>
              <Alert variant="warning" title="Иван Иванов" onClose={() => setShow(false)}>
                999999
              </Alert>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShow(true)}
              style={{ border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', padding: '8px 14px', borderRadius: 8, fontSize: 14, cursor: 'pointer' }}
            >
              Показать
            </button>
          )}
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
