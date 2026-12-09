import type { ReactElement } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import color from '../../../../tokens/color.json' with { type: 'json' };
import motion from '../../../../tokens/motion.json' with { type: 'json' };
import light from '../../../../tokens/semantic.light.json' with { type: 'json' };
import typography from '../../../../tokens/typography.json' with { type: 'json' };
import { BearIllustration, StatusBear } from '../bear/status-bear.js';
import { Button } from '../components/button.js';
import { PixelLoader } from '../components/pixel-loader.js';
import { ProgressBlocks } from '../components/progress-blocks.js';
import * as exports from '../index.js';

// 토큰 문서라 컴포넌트 매니페스트(MCP)에서 제외
const meta: Meta = { title: 'Foundations', tags: ['!manifest'] };
export default meta;

const names = (group: object) =>
  Object.keys(group).filter((key) => !key.startsWith('$'));
const palettes = Object.entries(color.color as Record<string, unknown>).filter(
  (entry): entry is [string, object] =>
    typeof entry[1] === 'object' &&
    entry[1] !== null &&
    !('$value' in entry[1]),
);

function Swatch({ cssVar, label }: { cssVar: string; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-14 border border-outline-variant pixel-notch"
        style={{ background: `var(${cssVar})` }}
      />
      <span className="typography-subtext-small text-on-surface-variant">
        {label}
      </span>
    </div>
  );
}

export const Colors: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <h2 className="typography-title-small">Semantic</h2>
        <div className="grid grid-cols-6 gap-4">
          {names(light.semantic).map((name) => (
            <Swatch
              key={name}
              cssVar={`--cowork-semantic-${name}`}
              label={name}
            />
          ))}
        </div>
      </section>
      {palettes.map(([group, steps]) => (
        <section key={group} className="flex flex-col gap-4">
          <h2 className="typography-title-small">Primitive / {group}</h2>
          <div className="grid grid-cols-8 gap-4">
            {names(steps).map((step) => (
              <Swatch
                key={step}
                cssVar={`--cowork-primitive-${group}-${step}`}
                label={`${group}-${step}`}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

type TypeToken = {
  $value: {
    fontSize: number;
    lineHeight: number;
    fontWeight: string;
    fontFamily?: string;
    letterSpacing?: number;
  };
};

export const Typography: StoryObj = {
  render: () => (
    <div className="flex flex-col divide-y divide-outline-variant">
      {Object.entries(typography.typography)
        .filter(([key]) => !key.startsWith('$'))
        .map(([name, token]) => {
          const {
            fontSize,
            lineHeight,
            fontWeight,
            fontFamily,
            letterSpacing,
          } = (token as TypeToken).$value;
          const weight = fontWeight.slice(1, -1).split('.').at(-1);
          const pixel = fontFamily?.includes('pixel');
          return (
            <div key={name} className="flex items-center gap-8 py-4">
              <div className="w-64 shrink-0 typography-subtext-medium text-on-surface-variant">
                typography-{name}
                <br />
                {fontSize}/{lineHeight} · {weight}
                {letterSpacing ? ` · ${letterSpacing}%` : ''}
              </div>
              <p className={`typography-${name}`}>
                {pixel ? 'NEW · BETA · DONE' : '함께 일하고, 함께 성장해요'}
              </p>
            </div>
          );
        })}
    </div>
  ),
};

const icons = Object.entries(exports).filter(
  ([name]) =>
    (name.endsWith('Icon') && name !== 'Icon') || name === 'CoworkLogo',
) as [string, (props: { width: number; height: number }) => ReactElement][];

/** 16 그리드 픽셀 아이콘. 16 · 24 · 32처럼 8의 배수에서만 칸이 또렷하다. */
export const Icons: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-end gap-6 bg-surface p-5 pixel-notch">
        {[16, 24, 32].map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <exports.BellIcon size={size} />
            <span className="typography-subtext-small text-on-surface-variant tabular-nums">
              {size}px
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-8 gap-3">
        {icons.map(([name, Component]) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 bg-surface p-4 pixel-notch"
          >
            <Component width={24} height={24} />
            <span className="typography-subtext-small text-on-surface-variant">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
};

const PRINCIPLES: [string, string][] = [
  [
    '스쿼시와 스트레치',
    '점프 전 1.12×0.84로 웅크리고, 떠오를 때 0.9×1.12로 늘어난다. 가로×세로를 1 근처로 맞춰 부피를 유지한다.',
  ],
  [
    '예비 동작',
    '점프 전 웅크림, 전구는 어둡게 머물렀다가 켜짐, 버튼은 누르는 순간 96%로 눌림.',
  ],
  [
    '연출',
    '상태는 정점에서 바뀌고 효과는 착지한 뒤에 시작한다. 목록 크기에서는 루프를 끈다.',
  ],
  [
    '스트레이트 어헤드와 포즈 투 포즈',
    '상태 전환은 키 포즈 6장 사이를 이징으로 채운다. Z 효과는 한 칸씩 이어 움직인다.',
  ],
  [
    '팔로우 스루와 오버래핑 액션',
    '착지 후 0.97×1.04로 출렁인다. 노트북 위 두 앞발은 0.25초 엇갈린다. 버튼 복귀와 토스트는 오버슈트.',
  ],
  [
    '슬로우 인과 슬로우 아웃',
    '정점에서 느려지고 떨어질 때 빨라진다. UI 등장은 ease-out.',
  ],
  [
    '곡선 운동',
    'Z는 옆으로 나갔다 돌아오며 곡선을 그리고 떠오른다. 점프도 위로 갔다 같은 자리로 내려온다.',
  ],
  ['2차 동작', '깜빡임 · 숨쉬기 · 앞발 타이핑. 1칸 크기로 작게.'],
  [
    '타이밍',
    '깜빡임 4.2초마다 0.13초, 상태 전환 0.68초, UI 피드백 0.14–0.22초.',
  ],
  [
    '과장',
    '축하 일러스트의 반짝이는 130%까지 커졌다 돌아온다. 점프 높이는 몸 높이의 1/4.',
  ],
  [
    '솔리드 드로잉',
    '몸은 24×24 그리드 한 장으로 고정하고 소품만 얹는다. 변형 기준점은 항상 발 아래 중앙.',
  ],
  [
    '호소력',
    '브랜드 시트 포즈(집중 모드 노트북 · 휴식 모드 머그컵 · 최고! 반짝이 · 아이디어 전구)를 그대로 쓴다. 상태는 API에 있는 네 가지만 만든다.',
  ],
];

/** 토큰 그룹에서 `$`로 시작하지 않는 항목의 [이름, 값] */
const tokenValues = <T,>(group: object) =>
  Object.entries(group)
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, token]) => [key, (token as { $value: T }).$value] as const);

/** CLIP STUDIO 애니메이션 12가지 기본 원칙 기준. */
export const Motion: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-6">
        <table className="typography-subtext-medium">
          <tbody>
            {tokenValues<number>(motion.duration).map(([key, ms]) => (
              <tr key={key} className="border-b border-outline-variant">
                <td className="py-2 pr-4">--cowork-duration-{key}</td>
                <td className="tabular-nums">{ms}ms</td>
              </tr>
            ))}
            {tokenValues<number[]>(motion.easing).map(([key, points]) => (
              <tr key={key} className="border-b border-outline-variant">
                <td className="py-2 pr-4">ease-cowork-{key}</td>
                <td>cubic-bezier({points.join(', ')})</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-3 bg-surface p-5 pixel-notch">
          <div className="flex items-end gap-3">
            <StatusBear status="online" size={96} />
            <BearIllustration pose="celebrate" size={96} />
            <StatusBear status="away" size={96} />
          </div>
          <ProgressBlocks total={7} done={2} inProgress={2} />
          <div className="flex items-center gap-4">
            <Button size="S">눌러 보기</Button>
            <PixelLoader />
          </div>
        </div>
      </div>
      <ol className="grid grid-cols-2 gap-3">
        {PRINCIPLES.map(([name, body], i) => (
          <li key={name} className="flex gap-3 bg-surface p-4 pixel-notch">
            <span className="typography-label-small font-bold text-primary tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="flex flex-col gap-1">
              <b className="typography-label-small">{name}</b>
              <span className="typography-subtext-medium text-on-surface-variant">
                {body}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  ),
};
