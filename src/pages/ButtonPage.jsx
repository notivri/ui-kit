import { useState } from 'react'
import { Button } from '../components/ui'
import { DemoPage, DemoSection, DemoRow, DemoStack } from './DemoBlock'

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ButtonPage() {
  const [loading, setLoading] = useState(false)

  const triggerLoading = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1500)
  }

  return (
    <DemoPage title="Button" description="Кнопки.">
      <DemoSection title="Варианты">
        <DemoRow>
          <Button>Кнопка</Button>
          <Button variant="secondary">Кнопка</Button>
          <Button variant="outline">Кнопка</Button>
          <Button variant="ghost">Кнопка</Button>
          <Button variant="danger">Кнопка</Button>
          <Button variant="dangerSoft">Кнопка</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Размеры">
        <DemoRow>
          <Button size="sm">Кнопка</Button>
          <Button size="md">Кнопка</Button>
          <Button size="lg">Кнопка</Button>
          <Button size="sm" variant="secondary">Кнопка</Button>
          <Button size="md" variant="secondary">Кнопка</Button>
          <Button size="lg" variant="secondary">Кнопка</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="С иконкой">
        <DemoRow>
          <Button><PlusIcon />Кнопка</Button>
          <Button variant="secondary"><PlusIcon />Кнопка</Button>
          <Button variant="outline">Кнопка<ArrowIcon /></Button>
          <Button variant="ghost"><PlusIcon />Кнопка</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Только иконка">
        <DemoRow>
          <Button iconOnly aria-label="Кнопка"><PlusIcon /></Button>
          <Button iconOnly variant="secondary" aria-label="Кнопка"><PlusIcon /></Button>
          <Button iconOnly variant="outline" aria-label="Кнопка"><PlusIcon /></Button>
          <Button iconOnly variant="ghost" aria-label="Кнопка"><PlusIcon /></Button>
          <Button iconOnly variant="danger" aria-label="Кнопка"><PlusIcon /></Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Состояния">
        <DemoRow>
          <Button disabled>Кнопка</Button>
          <Button variant="secondary" disabled>Кнопка</Button>
          <Button variant="outline" disabled>Кнопка</Button>
          <Button loading={loading} onClick={triggerLoading}>
            {loading ? 'Загрузка' : 'Кнопка'}
          </Button>
          <Button variant="secondary" loading>Загрузка</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="На всю ширину">
        <DemoStack>
          <div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button fullWidth>Кнопка</Button>
            <Button fullWidth variant="secondary">Кнопка</Button>
            <Button fullWidth variant="outline">Кнопка</Button>
          </div>
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
