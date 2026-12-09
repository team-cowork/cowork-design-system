import type { Meta, StoryObj } from '@storybook/react-vite';

import { Counter } from './counter.js';
import { ProgressBlocks } from './progress-blocks.js';

const meta = {
  title: 'Components/Counter',
  component: Counter,
  args: { value: 3, tone: 'brand' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['brand', 'neutral', 'bear'] },
  },
} satisfies Meta<typeof Counter>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};

export const Values: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex items-center gap-3">
      <Counter value={3} label="안 읽은 메시지" />
      <Counter value={12} />
      <Counter value={128} />
      <Counter value={7} tone="neutral" />
      <Counter value={2} tone="bear" />
    </div>
  ),
};

/** 이슈 한 개당 한 칸. 스프린트 진행률에 쓴다. */
export const Progress: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      <ProgressBlocks total={7} done={2} inProgress={2} />
      <span className="typography-subtext-small font-semibold text-on-surface-variant tabular-nums">
        7개 중 2개 완료
      </span>
    </div>
  ),
};
