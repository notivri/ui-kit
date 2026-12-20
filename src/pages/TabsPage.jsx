import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui'
import { DemoPage, DemoSection } from './DemoBlock'

export function TabsPage() {
  return (
    <DemoPage title="Tabs" description="Вкладки.">
      <DemoSection title="Базовые">
        <Tabs defaultValue="1">
          <TabsList>
            <TabsTrigger value="1">Иван Иванов</TabsTrigger>
            <TabsTrigger value="2">Иван Иванов</TabsTrigger>
            <TabsTrigger value="3">Иван Иванов</TabsTrigger>
          </TabsList>
          <TabsContent value="1">
            <div style={{ padding: 20, border: '1px solid var(--border)', borderRadius: 10, background: 'var(--bg)' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>Иван Иванов</div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>999999</div>
            </div>
          </TabsContent>
          <TabsContent value="2">
            <div style={{ padding: 20, border: '1px solid var(--border)', borderRadius: 10, background: 'var(--bg)' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>Иван Иванов</div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>999999</div>
            </div>
          </TabsContent>
          <TabsContent value="3">
            <div style={{ padding: 20, border: '1px solid var(--border)', borderRadius: 10, background: 'var(--bg)' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>Иван Иванов</div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>999999</div>
            </div>
          </TabsContent>
        </Tabs>
      </DemoSection>

      <DemoSection title="Пример">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">999999</TabsTrigger>
            <TabsTrigger value="b">999999</TabsTrigger>
            <TabsTrigger value="c">999999</TabsTrigger>
            <TabsTrigger value="d">999999</TabsTrigger>
          </TabsList>
          <TabsContent value="a"><div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Иван Иванов</div></TabsContent>
          <TabsContent value="b"><div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Иван Иванов</div></TabsContent>
          <TabsContent value="c"><div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Иван Иванов</div></TabsContent>
          <TabsContent value="d"><div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Иван Иванов</div></TabsContent>
        </Tabs>
      </DemoSection>
    </DemoPage>
  )
}
