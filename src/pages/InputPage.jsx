import { useState } from 'react'
import { Input, Textarea } from '../components/ui'
import { DemoPage, DemoSection, DemoGrid } from './DemoBlock'

export function InputPage() {
  const [value, setValue] = useState('Иван Иванов')

  return (
    <DemoPage title="Input" description="Поля ввода.">
      <DemoSection title="Базовые">
        <DemoGrid>
          <Input label="Имя" placeholder="Иван Иванов" />
          <Input label="Почта" type="email" placeholder="ivan@example.com" />
          <Input label="Пароль" type="password" placeholder="999999" />
          <Input label="Отключено" placeholder="999999" disabled defaultValue="999999" />
        </DemoGrid>
      </DemoSection>

      <DemoSection title="Размеры">
        <DemoGrid>
          <Input size="sm" label="Маленький" placeholder="Иван Иванов" />
          <Input size="md" label="Средний" placeholder="Иван Иванов" />
          <Input size="lg" label="Большой" placeholder="Иван Иванов" />
        </DemoGrid>
      </DemoSection>

      <DemoSection title="Подсказка и ошибка">
        <DemoGrid>
          <Input label="Имя" placeholder="Иван Иванов" hint="999999" />
          <Input label="Почта" placeholder="ivan@example.com" defaultValue="999999" error="Ошибка" />
          <Input label="Значение" value={value} onChange={(e) => setValue(e.target.value)} hint={`${value.length}`} />
        </DemoGrid>
      </DemoSection>

      <DemoSection title="Префикс и суффикс">
        <DemoGrid>
          <Input label="Сайт" placeholder="example.com" prefix={<span>https://</span>} />
          <Input label="Цена" placeholder="999999" prefix={<span>₽</span>} suffix={<span>RUB</span>} />
          <Input
            label="Поиск"
            placeholder="Иван Иванов"
            prefix={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm10 2-4.35-4.35" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            }
          />
        </DemoGrid>
      </DemoSection>

      <DemoSection title="Textarea">
        <DemoGrid>
          <Textarea label="Текст" placeholder="Иван Иванов" />
          <Textarea label="Текст" placeholder="Иван Иванов" hint="999999" rows={5} />
          <Textarea label="Текст" placeholder="Иван Иванов" error="Ошибка" />
        </DemoGrid>
      </DemoSection>
    </DemoPage>
  )
}
