'use client';

import { type Ref, useEffect, useLayoutEffect, useRef, useState } from 'react';

import {
  BEAR_SPRITES,
  BEAR_TILE_PATH,
  type BearPaint,
  type BearPart,
} from './bear-sprites.js';

/**
 * 사용자 상태. 웹 클라이언트 `UserStatus`와 같다.
 * 서버 `status`(online · offline)와 `custom_status`(ONLINE · AWAY · DO_NOT_DISTURB)를 합친 값이며,
 * API에 없는 상태는 두지 않는다.
 */
export type BearStatus = keyof typeof BEAR_SPRITES.states;

export const BEAR_STATUS_LABEL: Record<BearStatus, string> = {
  online: '온라인',
  away: '자리 비움',
  do_not_disturb: '방해 금지',
  offline: '오프라인',
};

const STATUS_TILE: Record<BearStatus, string> = {
  online: 'var(--cowork-primitive-status-online)',
  away: 'var(--cowork-primitive-status-away)',
  do_not_disturb: 'var(--cowork-primitive-status-do-not-disturb)',
  offline: 'var(--cowork-primitive-status-offline)',
};

/** 상태가 아닌 곰돌이 일러스트. 완료 축하 토스트와 빈 화면에만 쓴다. */
export type BearPose = keyof typeof BEAR_SPRITES.poses;

const POSE_TILE = 'var(--cowork-primitive-highlight)';

type BearSprite =
  | (typeof BEAR_SPRITES.states)[BearStatus]
  | (typeof BEAR_SPRITES.poses)[BearPose];

/** 32의 배수만 쓴다. 배수가 아니면 픽셀 경계가 흐려진다. */
export type BearSize = 32 | 64 | 96 | 128 | 192;

interface BearBaseProps {
  size?: BearSize;
  /** 숨쉬기와 소품 루프. 기본은 64 이상에서만 켠다 (목록 크기에서는 시선이 흩어지지 않게). */
  animated?: boolean;
  /** 색 타일. false면 곰돌이만 그린다. */
  tile?: boolean;
  /** 스크린리더 이름. 옆에 같은 내용의 텍스트가 있으면 decorative로 숨긴다. */
  label?: string;
  decorative?: boolean;
  className?: string;
}

/*
 * 상태 전환은 포즈 투 포즈로 만든다.
 * 웅크림(예비 동작) → 늘어나며 상승(스트레치) → 정점에서 상태 교체(연출)
 * → 늘어나며 낙하 → 착지 스쿼시 → 한 번 출렁임(팔로우 스루). 합계 680ms.
 */
const RISE: Keyframe[] = [
  { transform: 'translateY(0) scale(1, 1)', easing: 'cubic-bezier(.3,0,.6,1)' },
  {
    offset: 0.4,
    transform: 'translateY(0) scale(1.12, .84)',
    easing: 'cubic-bezier(.15,.7,.3,1)',
  },
  {
    offset: 0.75,
    transform: 'translateY(-4px) scale(.9, 1.12)',
    easing: 'cubic-bezier(.3,.6,.5,1)',
  },
  { transform: 'translateY(-6px) scale(1, 1)' },
];
const LAND: Keyframe[] = [
  {
    transform: 'translateY(-6px) scale(1, 1)',
    easing: 'cubic-bezier(.55,0,.9,.5)',
  },
  { offset: 0.4, transform: 'translateY(-1px) scale(.92, 1.1)' },
  {
    offset: 0.5,
    transform: 'translateY(0) scale(1.14, .86)',
    easing: 'cubic-bezier(.2,.8,.3,1)',
  },
  {
    offset: 0.75,
    transform: 'translateY(0) scale(.97, 1.04)',
    easing: 'cubic-bezier(.45,0,.55,1)',
  },
  { transform: 'translateY(0) scale(1, 1)' },
];
const RISE_MS = 300;
const LAND_MS = 380;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const partClass = (name: string, fx?: boolean) =>
  [...name.split(' ').map((c) => `cw-bear-${c}`), fx && 'cw-bear-fx']
    .filter(Boolean)
    .join(' ');

function Paints({ paints }: { paints: readonly BearPaint[] }) {
  return paints.map(([fill, d]) => <path key={fill} fill={fill} d={d} />);
}

function Layer({ part, fx }: { part: BearPart; fx?: boolean }) {
  const [name, paints] = part;
  return (
    <g className={partClass(name, fx)}>
      <Paints paints={paints} />
    </g>
  );
}

interface BearSvgProps extends BearBaseProps {
  /** 클래스 이름(`cw-bear--{name}`)과 애니메이션을 고르는 키 */
  name: string;
  sprite: BearSprite;
  tileFill: string;
  defaultLabel: string;
  entering?: boolean;
  rigRef?: Ref<SVGGElement>;
}

function BearSvg({
  name,
  sprite,
  tileFill,
  defaultLabel,
  size = 32,
  animated,
  tile = true,
  label,
  decorative = false,
  className,
  entering = false,
  rigRef,
}: BearSvgProps) {
  const live = animated ?? size >= 64;
  const eyes =
    sprite.eyes === 'open' ? (
      <>
        <g className="cw-bear-eyes">
          <Paints paints={BEAR_SPRITES.eyes.open} />
        </g>
        <g className="cw-bear-lids">
          <Paints paints={BEAR_SPRITES.eyes.lids} />
        </g>
      </>
    ) : (
      <g className="cw-bear-eyes">
        <Paints paints={BEAR_SPRITES.eyes[sprite.eyes]} />
      </g>
    );

  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : (label ?? defaultLabel)}
      className={[
        'cw-bear',
        `cw-bear--${name}`,
        live && 'cw-bear--live',
        entering && 'cw-bear--entering',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {tile && (
        <path
          className="cw-bear-tile"
          d={BEAR_TILE_PATH}
          style={{ fill: tileFill }}
        />
      )}
      <g ref={rigRef} className="cw-bear-rig">
        <g className="cw-bear-body">
          <Paints paints={BEAR_SPRITES.body} />
        </g>
        {eyes}
        {sprite.rig.map((part) => (
          <Layer key={part[0]} part={part} />
        ))}
      </g>
      {sprite.fx.map((part) => (
        <Layer key={part[0]} part={part} fx />
      ))}
    </svg>
  );
}

export interface StatusBearProps extends BearBaseProps {
  status: BearStatus;
}

/**
 * 사용자 상태를 픽셀 곰돌이로 보여준다.
 * 바탕색 · 소품 · 표정을 한꺼번에 바꿔 32px에서도 실루엣으로 구분된다.
 * status가 바뀌면 점프하면서 정점에서 새 상태로 바뀐다.
 */
export function StatusBear({ status, ...props }: StatusBearProps) {
  const [shown, setShown] = useState(status);
  const [entering, setEntering] = useState(false);
  const rigRef = useRef<SVGGElement>(null);
  const rise = useRef<Animation | null>(null);
  const landing = useRef(false);

  useEffect(() => {
    if (status === shown) return;
    const rig = rigRef.current;
    if (!rig?.animate || prefersReducedMotion()) {
      setShown(status);
      return;
    }
    let cancelled = false;
    const animation = rig.animate(RISE, {
      duration: RISE_MS,
      fill: 'forwards',
    });
    rise.current = animation;
    animation.finished
      .then(() => {
        if (cancelled) return;
        landing.current = true;
        setEntering(true);
        setShown(status);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      if (!landing.current) animation.cancel();
    };
  }, [status, shown]);

  // 새 상태가 그려진 직후, 정점 자세에서 이어서 착지시킨다.
  useLayoutEffect(() => {
    if (!landing.current) return;
    landing.current = false;
    rise.current?.cancel();
    const rig = rigRef.current;
    if (!rig) return;
    const animation = rig.animate(LAND, { duration: LAND_MS });
    animation.finished.then(() => setEntering(false)).catch(() => {});
  }, [shown]);

  return (
    <BearSvg
      {...props}
      name={shown}
      sprite={BEAR_SPRITES.states[shown]}
      tileFill={STATUS_TILE[shown]}
      defaultLabel={BEAR_STATUS_LABEL[shown]}
      entering={entering}
      rigRef={rigRef}
    />
  );
}

export interface BearIllustrationProps extends BearBaseProps {
  /** celebrate: 완료 축하(웃는 눈 + 반짝이), idea: 빈 화면 · 첫 시작(전구) */
  pose: BearPose;
}

const POSE_LABEL: Record<BearPose, string> = {
  celebrate: '축하하는 곰돌이',
  idea: '전구를 켠 곰돌이',
};

/** 상태가 아닌 곰돌이 일러스트. 완료 축하 토스트와 빈 화면에만 쓴다. */
export function BearIllustration({ pose, ...props }: BearIllustrationProps) {
  return (
    <BearSvg
      {...props}
      name={pose}
      sprite={BEAR_SPRITES.poses[pose]}
      tileFill={POSE_TILE}
      defaultLabel={POSE_LABEL[pose]}
    />
  );
}
