import { Button } from '../components/ui'
import { DemoPage, DemoSection, DemoRow } from './DemoBlock'
import styles from '../components/ui/Tooltip.module.css'

function TooltipPreview({ content, side = 'top', children }) {
  return (
    <span className={styles.root} style={{ margin: 24 }}>
      {children}
      <span role="tooltip" className={`${styles.tooltip} ${styles[side]}`} style={{ animation: 'none' }}>
        {content}
      </span>
    </span>
  )
}

export function TooltipPage() {
  return (
    <DemoPage title="Tooltip" description="Подсказки.">
      <DemoSection title="Позиции">
        <DemoRow>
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
        </DemoRow>
      </DemoSection>

      <DemoSection title="Пример">
        <DemoRow>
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
        </DemoRow>
      </DemoSection>
    </DemoPage>
  )
}
