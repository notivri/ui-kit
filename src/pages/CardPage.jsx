import { Avatar, Badge, Button, Card, CardBody, CardFooter, CardHeader, Input, Progress } from '../components/ui'
import { DemoPage, DemoSection, DemoGrid } from './DemoBlock'

export function CardPage() {
  return (
    <DemoPage title="Card" description="Карточки.">
      <DemoSection title="Базовые">
        <DemoGrid>
          <Card>
            <CardHeader title="Иван Иванов" description="999999" />
            <CardBody>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>999999</div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Иван Иванов" description="999999" action={<Button size="sm" variant="secondary">Кнопка</Button>} />
            <CardBody>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>999999</div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Иван Иванов" description="999999" action={<Badge variant="success" dot>999999</Badge>} />
            <CardBody>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name="Иван Иванов" size="sm" />
                  <span style={{ fontSize: 14, color: 'var(--text)' }}>Иван Иванов</span>
                </div>
                <Progress value={64} label="999999" showValue />
              </div>
            </CardBody>
          </Card>
        </DemoGrid>
      </DemoSection>

      <DemoSection title="С футером">
        <DemoGrid>
          <Card>
            <CardHeader title="Иван Иванов" description="999999" />
            <CardBody>
              <Input label="Почта" type="email" placeholder="ivan@example.com" />
            </CardBody>
            <CardFooter>
              <Button variant="ghost">Кнопка</Button>
              <Button>Кнопка</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader title="Иван Иванов" description="999999" />
            <CardBody>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Progress value={82} label="999999" showValue variant="warning" />
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>999999</div>
              </div>
            </CardBody>
            <CardFooter>
              <Button variant="secondary" fullWidth>Кнопка</Button>
            </CardFooter>
          </Card>
        </DemoGrid>
      </DemoSection>

      <DemoSection title="Отступы">
        <DemoGrid>
          <Card padding="sm">
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>999999</div>
          </Card>
          <Card padding="md">
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>999999</div>
          </Card>
          <Card padding="lg">
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>999999</div>
          </Card>
        </DemoGrid>
      </DemoSection>
    </DemoPage>
  )
}
