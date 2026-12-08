import type { Meta, StoryObj } from '@storybook/react-vite';

import { ChatIcon } from '../icons/chat-icon.js';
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
