import { useState } from 'react'
import { Switch } from '../components/ui'
import { DemoPage, DemoSection, DemoRow, DemoStack } from './DemoBlock'

export function SwitchPage() {
  const [a, setA] = useState(true)
  const [b, setB] = useState(false)
  const [c, setC] = useState(false)

  return (
    <DemoPage title="Switch" description="Переключатели.">
      <DemoSection title="Базовые">
        <DemoRow>
          <Switch label="Иван Иванов" />
          <Switch label="Иван Иванов" defaultChecked />
          <Switch label="Иван Иванов" disabled />
          <Switch label="Иван Иванов" disabled defaultChecked />
        </DemoRow>
      </DemoSection>

      <DemoSection title="С описанием">
        <DemoStack>
          <Switch label="Иван Иванов" description="999999" checked={a} onChange={(e) => setA(e.target.checked)} />
          <Switch label="Иван Иванов" description="999999" checked={b} onChange={(e) => setB(e.target.checked)} />
          <Switch label="Иван Иванов" description="999999" checked={c} onChange={(e) => setC(e.target.checked)} />
        </DemoStack>
      </DemoSection>

      <DemoSection title="Список">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, width: '100%', maxWidth: 520 }}>
          {['Иван Иванов', 'Иван Иванов', 'Иван Иванов'].map((label, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', gap: 24, padding: '14px 0', borderBottom: index < 2 ? '1px solid var(--border)' : 'none' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{label}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>999999</div>
              </div>
              <Switch defaultChecked={index < 2} aria-label={label} />
            </div>
          ))}
        </div>
      </DemoSection>
    </DemoPage>
  )
}
