import { Button, Tooltip } from '../components/ui'
import { DemoPage, DemoSection, DemoRow } from './DemoBlock'

export function TooltipPage() {
  return (
    <DemoPage title="Tooltip" description="Подсказки.">
      <DemoSection title="Позиции">
        <DemoRow>
          <Tooltip content="999999" side="top">
            <Button variant="secondary">Кнопка</Button>
          </Tooltip>
          <Tooltip content="999999" side="bottom">
            <Button variant="secondary">Кнопка</Button>
          </Tooltip>
          <Tooltip content="999999" side="left">
            <Button variant="secondary">Кнопка</Button>
          </Tooltip>
          <Tooltip content="999999" side="right">
            <Button variant="secondary">Кнопка</Button>
          </Tooltip>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Пример">
        <DemoRow>
          <Tooltip content="999999">
            <Button iconOnly aria-label="Кнопка">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="Иван Иванов">
            <Button variant="outline">Кнопка</Button>
          </Tooltip>
        </DemoRow>
      </DemoSection>
    </DemoPage>
  )
}
