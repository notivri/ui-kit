import { Button } from '../components/ui'
import { DemoPage, DemoSection } from './DemoBlock'
import styles from '../components/ui/Tooltip.module.css'

function TooltipPreview({ content, side = 'top', children }) {
  return (
    <div style={{ minHeight: 96, minWidth: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className={styles.root}>
        {children}
        <span role="tooltip" className={`${styles.tooltip} ${styles[side]}`} style={{ animation: 'none' }}>
          {content}
        </span>
      </span>
    </div>
  )
}

export function TooltipPage() {
  return (
    <DemoPage title="Tooltip" description="Подсказки.">
      <DemoSection title="Позиции">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, alignItems: 'center' }}>
          <TooltipPreview content="999999" side="top">
            <Button variant="secondary">Кнопка</Button>
          </TooltipPreview>
          <TooltipPreview content="999999" side="bottom">
            <Button variant="secondary">Кнопка</Button>
          </TooltipPreview>
          <TooltipPreview content="999999" side="left">
            <Button variant="secondary">Кнопка</Button>
          </TooltipPreview>
          <TooltipPreview content="999999" side="right">
            <Button variant="secondary">Кнопка</Button>
          </TooltipPreview>
        </div>
      </DemoSection>

      <DemoSection title="Пример">
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
          <TooltipPreview content="999999" side="top">
            <Button iconOnly aria-label="Кнопка">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </Button>
          </TooltipPreview>
          <TooltipPreview content="Иван Иванов" side="top">
            <Button variant="outline">Кнопка</Button>
          </TooltipPreview>
        </div>
      </DemoSection>
    </DemoPage>
  )
}
