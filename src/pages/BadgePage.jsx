import { Badge } from '../components/ui'
import { DemoPage, DemoSection, DemoRow, DemoStack } from './DemoBlock'

export function BadgePage() {
  return (
    <DemoPage title="Badge" description="Бейджи.">
      <DemoSection title="Варианты">
        <DemoRow>
          <Badge variant="neutral">999999</Badge>
          <Badge variant="primary">999999</Badge>
          <Badge variant="success">999999</Badge>
          <Badge variant="warning">999999</Badge>
          <Badge variant="danger">999999</Badge>
          <Badge variant="info">999999</Badge>
          <Badge variant="solid">999999</Badge>
        </DemoRow>
      </DemoSection>

      <DemoSection title="С точкой">
        <DemoRow>
          <Badge variant="neutral" dot>999999</Badge>
          <Badge variant="primary" dot>999999</Badge>
          <Badge variant="success" dot>999999</Badge>
          <Badge variant="warning" dot>999999</Badge>
          <Badge variant="danger" dot>999999</Badge>
          <Badge variant="info" dot>999999</Badge>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Размеры">
        <DemoRow>
          <Badge size="sm" variant="primary">999999</Badge>
          <Badge size="md" variant="primary">999999</Badge>
          <Badge size="sm" variant="success" dot>999999</Badge>
          <Badge size="md" variant="success" dot>999999</Badge>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Примеры">
        <DemoStack>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: 'var(--text)' }}>
            <span>Иван Иванов</span>
            <Badge variant="success" dot>999999</Badge>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: 'var(--text)' }}>
            <span>Иван Иванов</span>
            <Badge variant="neutral">999999</Badge>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: 'var(--text)' }}>
            <span>Иван Иванов</span>
            <Badge variant="primary">999999</Badge>
          </div>
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
