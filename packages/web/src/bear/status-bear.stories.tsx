import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../components/button.js';
import {
  BEAR_STATUS_LABEL,
  BearIllustration,
  type BearStatus,
  StatusBear,
} from './status-bear.js';

const meta = {
  title: 'Bear/Status Bear',
  component: StatusBear,
  args: { status: 'online', size: 128 },
  argTypes: {
    status: {
      control: 'inline-radio',
      options: Object.keys(BEAR_STATUS_LABEL),
    },
    size: { control: 'inline-radio', options: [32, 64, 96, 128, 192] },
  },
} satisfies Meta<typeof StatusBear>;
export default meta;

/** 웹 클라이언트 USER_STATUSES와 같은 순서 */
const STATUSES = Object.keys(BEAR_STATUS_LABEL) as BearStatus[];

const HINT: Record<BearStatus, string> = {
  online: '민트 바탕 · 기본 표정',
  away: '살구 바탕 · 감은 눈 · 머그컵과 Z',
  do_not_disturb: '분홍 바탕 · 헤드폰과 노트북',
  offline: '회색 바탕 · 흑백 · 움직임 없음',
};

export const Playground: StoryObj<typeof meta> = {};

/** API 사용자 상태 네 가지. 바탕색 · 소품 · 표정을 한꺼번에 바꿔 32px에서도 구분된다. */
export const AllStatuses: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3">
        {STATUSES.map((status) => (
          <div
            key={status}
            className="flex flex-col items-center gap-2 bg-surface p-4 text-center break-keep pixel-notch"
          >
            <StatusBear status={status} size={96} decorative />
            <b className="typography-label-small">
              {BEAR_STATUS_LABEL[status]}
            </b>
            <span className="typography-subtext-small text-on-surface-variant">
              {HINT[status]}
            </span>
            <code className="typography-subtext-small text-on-surface-variant">
              {status}
            </code>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-2">
        {STATUSES.map((status) => (
          <StatusBear key={status} status={status} size={32} />
        ))}
        <span className="ml-3 typography-subtext-small text-on-surface-variant">
          32 · 목록 크기 (루프 없음)
        </span>
      </div>
    </div>
  ),
};

/** 상태가 바뀌면 웅크렸다 뛰어올라 정점에서 바뀌고, 착지해서 한 번 출렁인다. */
export const Transition: StoryObj<typeof meta> = {
  render: () => {
    const [index, setIndex] = useState(0);
    const status = STATUSES[index % STATUSES.length];
    return (
      <div className="flex flex-col items-start gap-4">
        <StatusBear status={status} size={192} />
        <div className="flex items-center gap-3">
          <Button size="S" onClick={() => setIndex((i) => i + 1)}>
            다음 상태로
          </Button>
          <span className="typography-label-small">
            {BEAR_STATUS_LABEL[status]}
          </span>
        </div>
      </div>
    );
  },
};

function Member({ name, initial }: { name: string; initial: BearStatus }) {
  const [status, setStatus] = useState(initial);
  const next = () =>
    setStatus(STATUSES[(STATUSES.indexOf(status) + 1) % STATUSES.length]);
  return (
    <button
      type="button"
      onClick={next}
      className="flex w-full cursor-pointer items-center gap-3 px-2 py-1.5 text-left pixel-notch hover:bg-surface-variant"
    >
      <StatusBear status={status} size={32} decorative />
      <span className="flex flex-col">
        <b className="typography-label-small">{name}</b>
        <span className="typography-subtext-small text-on-surface-variant">
          {BEAR_STATUS_LABEL[status]}
        </span>
      </span>
    </button>
  );
}

/** 멤버 목록. 누르면 상태가 바뀐다. */
export const MemberList: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex w-60 flex-col gap-1 bg-surface p-2 pixel-notch">
      <Member name="junjuny" initial="do_not_disturb" />
      <Member name="도윤" initial="online" />
      <Member name="서연" initial="online" />
      <Member name="민재" initial="away" />
      <Member name="지호" initial="offline" />
    </div>
  ),
};

/** 상태가 아닌 일러스트. 완료 축하 토스트와 빈 화면에만 쓴다. */
export const Illustrations: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex items-end gap-6">
      <div className="flex flex-col items-center gap-2">
        <BearIllustration pose="celebrate" size={96} />
        <code className="typography-subtext-small">celebrate</code>
      </div>
      <div className="flex flex-col items-center gap-2">
        <BearIllustration pose="idea" size={96} />
        <code className="typography-subtext-small">idea</code>
      </div>
    </div>
  ),
};
