import type { Meta, StoryObj } from '@storybook/react-vite';

import { BearIllustration } from '../bear/status-bear.js';
import { CheckIcon } from '../icons/check-icon.js';
import { Button } from './button.js';
import { Toast } from './toast.js';
import { ToastProvider, useToast } from './toast-provider.js';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  args: { message: '저장했어요.', icon: <CheckIcon /> },
} satisfies Meta<typeof Toast>;
export default meta;

export const Static: StoryObj<typeof meta> = {};

/** 이슈 완료처럼 축하할 때만 곰돌이를 넣는다. */
export const Celebrate: StoryObj<typeof meta> = {
  args: {
    message: '#40 완료! 이번 스프린트 두 번째예요',
    icon: <BearIllustration pose="celebrate" size={32} animated decorative />,
  },
};

function Trigger() {
  const { toast } = useToast();
  return (
    <Button
      onClick={() => toast('링크를 복사했어요.', { icon: <CheckIcon /> })}
    >
      토스트 띄우기
    </Button>
  );
}

export const WithProvider: StoryObj<typeof meta> = {
  render: () => (
    <ToastProvider>
      <Trigger />
    </ToastProvider>
  ),
};
