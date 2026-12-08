import type { Meta, StoryObj } from '@storybook/react-vite';

import { LoadingPane } from './loading-pane.js';

const meta = {
  title: 'Components/States/LoadingPane',
  component: LoadingPane,
  args: { label: '불러오는 중' },
} satisfies Meta<typeof LoadingPane>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
