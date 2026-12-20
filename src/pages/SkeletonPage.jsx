import { Skeleton } from '../components/ui'
import { DemoPage, DemoSection, DemoStack } from './DemoBlock'

export function SkeletonPage() {
  return (
    <DemoPage title="Skeleton" description="Загрузка.">
      <DemoSection title="Базовые">
        <DemoStack>
          <div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Skeleton height={14} />
            <Skeleton height={14} width="90%" />
            <Skeleton height={14} width="75%" />
          </div>
        </DemoStack>
      </DemoSection>

      <DemoSection title="Формы">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <Skeleton width={48} height={48} circle />
          <Skeleton width={64} height={64} radius={12} />
          <div style={{ flex: 1, minWidth: 220, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Skeleton height={14} width="60%" />
            <Skeleton height={12} width="40%" />
          </div>
        </div>
      </DemoSection>

      <DemoSection title="Пример">
        <div style={{ width: '100%', maxWidth: 420, padding: 20, border: '1px solid var(--border)', borderRadius: 14, background: 'var(--bg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <Skeleton width={44} height={44} circle />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Skeleton width="55%" height={14} />
              <Skeleton width="35%" height={12} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Skeleton height={12} />
            <Skeleton height={12} width="95%" />
            <Skeleton height={12} width="70%" />
          </div>
        </div>
      </DemoSection>
    </DemoPage>
  )
}
