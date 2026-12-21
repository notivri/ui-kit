import { Dropdown, DropdownItem, DropdownLabel, DropdownMenu, DropdownSeparator, DropdownTrigger } from '../components/ui'
import { DemoPage, DemoSection, DemoRow } from './DemoBlock'

export function DropdownPage() {
  return (
    <DemoPage title="Dropdown" description="Меню.">
      <DemoSection title="Примеры">
        <DemoRow>
          <Dropdown>
            <DropdownTrigger>Кнопка</DropdownTrigger>
            <DropdownMenu>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <Dropdown>
            <DropdownTrigger>Кнопка</DropdownTrigger>
            <DropdownMenu>
              <DropdownLabel>999999</DropdownLabel>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownSeparator />
              <DropdownLabel>999999</DropdownLabel>
              <DropdownItem danger onClick={() => {}}>Иван Иванов</DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <Dropdown align="end">
            <DropdownTrigger>Кнопка</DropdownTrigger>
            <DropdownMenu>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownSeparator />
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Отключенный пункт">
        <DemoRow>
          <Dropdown>
            <DropdownTrigger>Кнопка</DropdownTrigger>
            <DropdownMenu>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
              <DropdownItem onClick={() => {}} disabled>Иван Иванов</DropdownItem>
              <DropdownItem onClick={() => {}}>Иван Иванов</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </DemoRow>
      </DemoSection>
    </DemoPage>
  )
}
