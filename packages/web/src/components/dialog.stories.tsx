import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './button.js';
import { ArchiveIcon } from '../icons/archive-icon.js';
import { Dialog } from './dialog.js';

const meta = { title: 'Components/Dialog', component: Dialog } satisfies Meta<
  typeof Dialog
>;
export default meta;

export const Confirm: StoryObj = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>열기</Button>
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          title="채널을 아카이브할까요?"
          description="아카이브한 채널은 보관함에서 다시 꺼낼 수 있어요."
          icon={<ArchiveIcon />}
        >
          <Button variant="weak" color="neutral" onClick={() => setOpen(false)}>
            취소
          </Button>
          <Button onClick={() => setOpen(false)}>아카이브</Button>
        </Dialog>
      </>
    );
  },
};

/** 되돌릴 수 없는 확인. 빨간 면 대신 아이콘 타일과 위험 버튼으로만 알린다. */
export const Danger: StoryObj = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>열기</Button>
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          tone="danger"
          title="채널을 삭제할까요?"
          description="메시지, 파일, 회의록이 모두 지워지고 되돌릴 수 없어요."
        >
          <Button variant="weak" color="neutral" onClick={() => setOpen(false)}>
            취소
          </Button>
          <Button color="danger" onClick={() => setOpen(false)}>
            삭제
          </Button>
        </Dialog>
      </>
    );
  },
};
