import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './button.js';
import { LoadingPane } from './loading-pane.js';
import { PixelLoader } from './pixel-loader.js';

const meta = {
  title: 'Components/States/LoadingPane',
  component: LoadingPane,
  args: { label: '불러오는 중' },
} satisfies Meta<typeof LoadingPane>;
export default meta;

export const Default: StoryObj<typeof meta> = {};

/** 영역 전체가 아니라 버튼 안이나 줄 안에서는 `PixelLoader`만 쓴다. */
export const InlineLoader: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="S" disabled>
        <PixelLoader size="sm" />
        저장 중
      </Button>
      <PixelLoader label="불러오는 중" />
    </div>
  ),
};
