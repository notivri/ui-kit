import { Button } from '../components/ui'
import { DemoPage, DemoSection, DemoRow } from './DemoBlock'
import { useToast } from '../context/ToastContext'

export function ToastPage() {
  const { success, error, warning, info } = useToast()

  return (
    <DemoPage title="Toast" description="Уведомления.">
      <DemoSection title="Варианты">
        <DemoRow>
          <Button variant="secondary" onClick={() => success({ title: 'Иван Иванов', message: '999999' })}>Кнопка</Button>
          <Button variant="secondary" onClick={() => error({ title: 'Иван Иванов', message: '999999' })}>Кнопка</Button>
          <Button variant="secondary" onClick={() => warning({ title: 'Иван Иванов', message: '999999' })}>Кнопка</Button>
          <Button variant="secondary" onClick={() => info({ title: 'Иван Иванов', message: '999999' })}>Кнопка</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Только заголовок">
        <DemoRow>
          <Button variant="secondary" onClick={() => success({ title: 'Иван Иванов' })}>Кнопка</Button>
          <Button variant="secondary" onClick={() => info({ title: 'Иван Иванов' })}>Кнопка</Button>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Пример">
        <DemoRow>
          <Button variant="secondary" onClick={() => info({ title: 'Иван Иванов', message: '999999 999999 999999' })}>Кнопка</Button>
        </DemoRow>
      </DemoSection>
    </DemoPage>
  )
}
