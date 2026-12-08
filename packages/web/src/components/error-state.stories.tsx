import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './button.js';
import { ErrorState } from './error-state.js';

const meta = {
  title: 'Components/States/ErrorState',
  component: ErrorState,
  args: {
    title: '메시지를 불러오지 못했어요',
    description: '잠시 후 다시 시도해 주세요.',
    action: <Button size="S">다시 시도</Button>,
  },
} satisfies Meta<typeof ErrorState>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
