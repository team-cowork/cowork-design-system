import type { Meta, StoryObj } from '@storybook/react-vite';

import { PlusIcon } from '../icons/plus-icon.js';
import { TrashIcon } from '../icons/trash-icon.js';
import { Button } from './button.js';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: '버튼', size: 'M', variant: 'fill', color: 'brand' },
  argTypes: {
    size: { control: 'inline-radio', options: ['S', 'M', 'L'] },
    variant: {
      control: 'inline-radio',
      options: ['fill', 'weak', 'outline'],
    },
    color: { control: 'inline-radio', options: ['brand', 'neutral', 'danger'] },
  },
} satisfies Meta<typeof Button>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};

export const Matrix: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(['fill', 'weak', 'outline'] as const).flatMap((variant) =>
        (['brand', 'neutral', 'danger'] as const).map((color) => (
          <div key={`${variant}-${color}`} className="flex items-center gap-3">
            {(['S', 'M', 'L'] as const).map((size) => (
              <Button key={size} size={size} variant={variant} color={color}>
                {`${variant} ${color} ${size}`}
              </Button>
            ))}
            <Button size="M" variant={variant} color={color} disabled>
              disabled
            </Button>
          </div>
        )),
      )}
    </div>
  ),
};

/** 실제로 자주 쓰는 조합 */
export const InContext: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <Button variant="outline" color="neutral">
          취소
        </Button>
        <Button>
          <PlusIcon />
          채널 만들기
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="weak" color="neutral">
          취소
        </Button>
        <Button color="danger">
          <TrashIcon />
          삭제
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Button size="S" variant="weak">
          이슈로 만들기
        </Button>
        <Button size="S" variant="weak" color="danger">
          나가기
        </Button>
      </div>
    </div>
  ),
};
