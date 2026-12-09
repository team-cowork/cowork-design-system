import type { Meta, StoryObj } from '@storybook/react-vite';

import { BearIllustration } from '../bear/status-bear.js';
import { ChatIcon } from '../icons/chat-icon.js';
import { LockIcon } from '../icons/lock-icon.js';
import { RefreshIcon } from '../icons/refresh-icon.js';
import { Button } from './button.js';
import { EmptyState } from './empty-state.js';
import { ErrorState } from './error-state.js';
import { LoadingPane } from './loading-pane.js';
import { PixelLoader } from './pixel-loader.js';

const meta: Meta = { title: 'Components/States' };
export default meta;

export const Empty: StoryObj = {
  render: () => (
    <EmptyState
      icon={<ChatIcon />}
      title="아직 메시지가 없어요"
      description="첫 메시지를 보내 보세요."
    />
  ),
};

/** 감정이 필요한 빈 화면에는 아이콘 대신 곰돌이를 크게 쓴다. */
export const EmptyWithBear: StoryObj = {
  render: () => (
    <EmptyState
      illustration={<BearIllustration pose="idea" size={128} decorative />}
      title="아직 노트가 없어요"
      description="회의록이나 스펙 문서를 써 두면 채널 사람 모두가 같은 내용을 보고 일해요."
      action={<Button size="S">첫 노트 쓰기</Button>}
    />
  ),
};

export const Loading: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-6">
      <LoadingPane label="메시지를 불러오는 중" />
      <div className="flex items-center gap-4">
        <Button size="S" disabled>
          <PixelLoader size="sm" />
          저장 중
        </Button>
        <PixelLoader label="불러오는 중" />
      </div>
    </div>
  ),
};

/** 재시도는 중립색 버튼. 빨강은 아이콘 타일에만 둔다. */
export const Error: StoryObj = {
  render: () => (
    <ErrorState
      code="ERROR 503"
      title="메시지를 불러오지 못했어요"
      description="서버가 잠시 응답하지 않아요. 잠시 후 다시 시도해 주세요."
      action={
        <Button size="S" variant="weak" color="neutral">
          <RefreshIcon />
          다시 시도
        </Button>
      }
    />
  ),
};

export const Forbidden: StoryObj = {
  render: () => (
    <ErrorState
      code="403"
      icon={<LockIcon />}
      title="이 채널을 볼 권한이 없어요"
      description="채널 관리자에게 초대를 요청해 주세요."
      action={
        <Button size="S" variant="weak" color="neutral">
          채널 목록으로
        </Button>
      }
    />
  ),
};
