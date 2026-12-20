import { Avatar, Badge, Button, Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from '../components/ui'
import { DemoPage, DemoSection } from './DemoBlock'

const rows = [
  { name: 'Иван Иванов', email: 'ivan@example.com', role: '999999', status: '999999' },
  { name: 'Иван Иванов', email: 'ivan@example.com', role: '999999', status: '999999' },
  { name: 'Иван Иванов', email: 'ivan@example.com', role: '999999', status: '999999' },
  { name: 'Иван Иванов', email: 'ivan@example.com', role: '999999', status: '999999' },
  { name: 'Иван Иванов', email: 'ivan@example.com', role: '999999', status: '999999' },
]

export function TablePage() {
  return (
    <DemoPage title="Table" description="Таблица.">
      <DemoSection title="Базовая">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Имя</TableHeaderCell>
              <TableHeaderCell>Почта</TableHeaderCell>
              <TableHeaderCell>Роль</TableHeaderCell>
              <TableHeaderCell>Статус</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar size="sm" name={row.name} />
                    <span style={{ fontWeight: 500 }}>{row.name}</span>
                  </div>
                </TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.role}</TableCell>
                <TableCell>
                  <Badge variant={index % 2 === 0 ? 'success' : 'warning'} dot>{row.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DemoSection>

      <DemoSection title="С действиями">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Имя</TableHeaderCell>
              <TableHeaderCell>Имя</TableHeaderCell>
              <TableHeaderCell>Число</TableHeaderCell>
              <TableHeaderCell>Статус</TableHeaderCell>
              <TableHeaderCell>Действие</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[
              { a: 'Иван Иванов', b: 'Иван Иванов', c: '999999', d: '999999' },
              { a: 'Иван Иванов', b: 'Иван Иванов', c: '999999', d: '999999' },
              { a: 'Иван Иванов', b: 'Иван Иванов', c: '999999', d: '999999' },
            ].map((row, index) => (
              <TableRow key={index}>
                <TableCell><span style={{ fontWeight: 500 }}>{row.a}</span></TableCell>
                <TableCell>{row.b}</TableCell>
                <TableCell>{row.c}</TableCell>
                <TableCell><Badge variant={index === 1 ? 'warning' : 'success'} dot>{row.d}</Badge></TableCell>
                <TableCell><Button size="sm" variant="ghost">Кнопка</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DemoSection>
    </DemoPage>
  )
}
