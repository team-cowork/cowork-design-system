import type { Meta, StoryObj } from '@storybook/react-vite';

import { BearIllustration } from '../bear/status-bear.js';
import { ChatIcon } from '../icons/chat-icon.js';
import { Button } from './button.js';
import { EmptyState } from './empty-state.js';

const meta = {
  title: 'Components/States/EmptyState',
  component: EmptyState,
  args: {
    icon: <ChatIcon />,
    title: '아직 메시지가 없어요',
    description: '첫 메시지를 보내 보세요.',
  },
} satisfies Meta<typeof EmptyState>;
export default meta;

export const Default: StoryObj<typeof meta> = {};

/** 감정이 필요한 빈 화면에는 아이콘 대신 곰돌이를 크게 쓴다. */
export const WithBear: StoryObj<typeof meta> = {
  args: {
    icon: undefined,
    illustration: <BearIllustration pose="idea" size={128} decorative />,
    title: '아직 노트가 없어요',
    description:
      '회의록이나 스펙 문서를 써 두면 채널 사람 모두가 같은 내용을 보고 일해요.',
    action: <Button size="S">첫 노트 쓰기</Button>,
  },
};
