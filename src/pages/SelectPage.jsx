import { useState } from 'react'
import { Select } from '../components/ui'
import { DemoPage, DemoSection, DemoGrid } from './DemoBlock'

const options = [
  { value: '1', label: 'Иван Иванов' },
  { value: '2', label: 'Иван Иванов' },
  { value: '3', label: 'Иван Иванов' },
  { value: '4', label: 'Иван Иванов' },
]

export function SelectPage() {
  const [value, setValue] = useState('1')

  return (
    <DemoPage title="Select" description="Выпадающий список.">
      <DemoSection title="Базовые">
        <DemoGrid>
          <Select label="Выбор" placeholder="Иван Иванов" options={options} />
          <Select label="Выбор" value={value} onChange={(e) => setValue(e.target.value)} options={options} />
          <Select label="Отключено" defaultValue="1" options={options} disabled />
        </DemoGrid>
      </DemoSection>

      <DemoSection title="Размеры">
        <DemoGrid>
          <Select size="sm" label="Маленький" defaultValue="1" options={options} />
          <Select size="md" label="Средний" defaultValue="1" options={options} />
          <Select size="lg" label="Большой" defaultValue="1" options={options} />
        </DemoGrid>
      </DemoSection>

      <DemoSection title="Подсказка и ошибка">
        <DemoGrid>
          <Select label="Город" placeholder="Иван Иванов" hint="999999" options={options} />
          <Select label="Город" placeholder="Иван Иванов" error="Ошибка" options={options} />
          <Select label="Город" defaultValue="1" options={options} />
        </DemoGrid>
      </DemoSection>
    </DemoPage>
  )
}
