import type { Meta, StoryObj } from '@storybook/react-vite';

import { LockIcon } from '../icons/lock-icon.js';
import { RefreshIcon } from '../icons/refresh-icon.js';
import { Button } from './button.js';
import { ErrorState } from './error-state.js';

/** 재시도는 중립색 버튼. 빨강은 아이콘 타일에만 둔다. */
const meta = {
  title: 'Components/States/ErrorState',
  component: ErrorState,
  args: {
    code: 'ERROR 503',
    title: '메시지를 불러오지 못했어요',
    description: '서버가 잠시 응답하지 않아요. 잠시 후 다시 시도해 주세요.',
    action: (
      <Button size="S" variant="weak" color="neutral">
        <RefreshIcon />
        다시 시도
      </Button>
    ),
  },
} satisfies Meta<typeof ErrorState>;
export default meta;

export const Default: StoryObj<typeof meta> = {};

export const Forbidden: StoryObj<typeof meta> = {
  args: {
    code: '403',
    icon: <LockIcon />,
    title: '이 채널을 볼 권한이 없어요',
    description: '채널 관리자에게 초대를 요청해 주세요.',
    action: (
      <Button size="S" variant="weak" color="neutral">
        채널 목록으로
      </Button>
    ),
  },
};
