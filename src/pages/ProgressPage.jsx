import { Progress } from '../components/ui'
import { DemoPage, DemoSection, DemoStack } from './DemoBlock'

export function ProgressPage() {
  return (
    <DemoPage title="Progress" description="Прогресс.">
      <DemoSection title="Базовые">
        <DemoStack>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={25} /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={50} /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={75} /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={100} /></div>
        </DemoStack>
      </DemoSection>

      <DemoSection title="С подписью">
        <DemoStack>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={64} label="Иван Иванов" showValue /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={32} label="Иван Иванов" showValue /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={88} label="Иван Иванов" showValue /></div>
        </DemoStack>
      </DemoSection>

      <DemoSection title="Размеры">
        <DemoStack>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={60} size="sm" label="999999" showValue /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={60} size="md" label="999999" showValue /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={60} size="lg" label="999999" showValue /></div>
        </DemoStack>
      </DemoSection>

      <DemoSection title="Варианты">
        <DemoStack>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={70} variant="primary" label="999999" showValue /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={70} variant="success" label="999999" showValue /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={70} variant="warning" label="999999" showValue /></div>
          <div style={{ width: '100%', maxWidth: 520 }}><Progress value={70} variant="danger" label="999999" showValue /></div>
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
