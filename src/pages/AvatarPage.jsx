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
          <Avatar size="lg" src="/images/avatar.jpg" name="Иван Иванов" />
          <Avatar size="md" src="/images/avatar.jpg" name="Иван Иванов" />
          <Avatar size="sm" src="/images/avatar.jpg" name="Иван Иванов" />
          <Avatar size="xl" src="/images/avatar.jpg" name="Иван Иванов" />
        </DemoRow>
      </DemoSection>

      <DemoSection title="Группа">
        <DemoStack>
          <AvatarGroup>
            <Avatar src="/images/avatar.jpg" name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar src="/images/avatar.jpg" name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
          </AvatarGroup>
          <AvatarGroup max={3}>
            <Avatar src="/images/avatar.jpg" name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar src="/images/avatar.jpg" name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
            <Avatar name="Иван Иванов" />
          </AvatarGroup>
        </DemoStack>
      </DemoSection>
    </DemoPage>
  )
}
