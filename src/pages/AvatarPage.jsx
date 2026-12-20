import { Avatar, AvatarGroup } from '../components/ui'
import { DemoPage, DemoSection, DemoRow, DemoStack } from './DemoBlock'

export function AvatarPage() {
  return (
    <DemoPage title="Avatar" description="Аватары.">
      <DemoSection title="Размеры">
        <DemoRow>
          <Avatar size="sm" name="Иван Иванов" />
          <Avatar size="md" name="Иван Иванов" />
          <Avatar size="lg" name="Иван Иванов" />
          <Avatar size="xl" name="Иван Иванов" />
        </DemoRow>
      </DemoSection>

      <DemoSection title="Инициалы">
        <DemoRow>
          <Avatar name="Иван Иванов" />
          <Avatar name="Иван Иванов" />
          <Avatar name="Иван Иванов" />
          <Avatar name="Иван Иванов" />
          <Avatar name="Иван" />
        </DemoRow>
      </DemoSection>

      <DemoSection title="С изображением">
        <DemoRow>
          <Avatar size="lg" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face" name="Иван Иванов" />
          <Avatar size="lg" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=face" name="Иван Иванов" />
          <Avatar size="lg" src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=96&h=96&fit=crop&crop=face" name="Иван Иванов" />
          <Avatar size="lg" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face" name="Иван Иванов" />
        </DemoRow>
      </DemoSection>

      <DemoSection title="Группа">
        <DemoStack>
          <AvatarGroup>
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
          </AvatarGroup>
          <AvatarGroup max={3}>
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
          </AvatarGroup>
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
