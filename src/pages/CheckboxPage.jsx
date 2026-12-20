import { useState } from 'react'
import { Checkbox } from '../components/ui'
import { DemoPage, DemoSection, DemoRow, DemoStack } from './DemoBlock'

export function CheckboxPage() {
  const [values, setValues] = useState({ a: true, b: false, c: true })
  const toggle = (key) => (e) => setValues((prev) => ({ ...prev, [key]: e.target.checked }))

  return (
    <DemoPage title="Checkbox" description="Чекбоксы.">
      <DemoSection title="Базовые">
        <DemoRow>
          <Checkbox label="Иван Иванов" />
          <Checkbox label="Иван Иванов" defaultChecked />
          <Checkbox label="Иван Иванов" disabled />
          <Checkbox label="Иван Иванов" disabled defaultChecked />
        </DemoRow>
      </DemoSection>

      <DemoSection title="С описанием">
        <DemoStack>
          <Checkbox label="Иван Иванов" description="999999" checked={values.a} onChange={toggle('a')} />
          <Checkbox label="Иван Иванов" description="999999" checked={values.b} onChange={toggle('b')} />
          <Checkbox label="Иван Иванов" description="999999" checked={values.c} onChange={toggle('c')} />
        </DemoStack>
      </DemoSection>

      <DemoSection title="Список">
        <DemoStack>
          <Checkbox label="Иван Иванов" defaultChecked />
          <Checkbox label="Иван Иванов" />
          <Checkbox label="Иван Иванов" />
          <Checkbox label="Иван Иванов" defaultChecked disabled />
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
