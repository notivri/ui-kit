import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui'
import { DemoPage, DemoSection } from './DemoBlock'

export function AccordionPage() {
  return (
    <DemoPage title="Accordion" description="Аккордеон.">
      <DemoSection title="Один открытый">
        <Accordion type="single" defaultValue="1">
          <AccordionItem value="1">
            <AccordionTrigger>Иван Иванов</AccordionTrigger>
            <AccordionContent>999999</AccordionContent>
          </AccordionItem>
          <AccordionItem value="2">
            <AccordionTrigger>Иван Иванов</AccordionTrigger>
            <AccordionContent>999999</AccordionContent>
          </AccordionItem>
          <AccordionItem value="3">
            <AccordionTrigger>Иван Иванов</AccordionTrigger>
            <AccordionContent>999999</AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoSection>

      <DemoSection title="Несколько открытых">
        <Accordion type="multiple" defaultValue={['a', 'c']}>
          <AccordionItem value="a">
            <AccordionTrigger>Иван Иванов</AccordionTrigger>
            <AccordionContent>999999</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Иван Иванов</AccordionTrigger>
            <AccordionContent>999999</AccordionContent>
          </AccordionItem>
          <AccordionItem value="c">
            <AccordionTrigger>Иван Иванов</AccordionTrigger>
            <AccordionContent>999999</AccordionContent>
          </AccordionItem>
          <AccordionItem value="d">
            <AccordionTrigger>Иван Иванов</AccordionTrigger>
            <AccordionContent>999999</AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoSection>
    </DemoPage>
  )
}
