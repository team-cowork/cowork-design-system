import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  BEAR_PALETTE,
  BEAR_POSES,
  BEAR_STATES,
  bearSprites,
  ICONS,
  iconPath,
  raster,
  toPath,
} from './build-pixel.mjs';

test('아이콘은 모두 16 그리드 안에 그려지고 비어 있지 않다', () => {
  for (const name of Object.keys(ICONS)) {
    assert.match(name, /^[a-z]+(-[a-z]+)*$/, `${name}: kebab-case가 아님`);
    assert.ok(iconPath(name).length > 0, `${name}: 빈 아이콘`);
  }
});

test('가로로 이어진 칸은 사각형 하나로 합친다', () => {
  const grid = raster(
    [
      ['f', 2, 1, 3, 1],
      ['x', 3, 1, 1, 1],
    ],
    16,
  );
  assert.equal(
    toPath(grid, (v) => v === 1),
    'M2 1h1v1h-1zM4 1h1v1h-1z',
  );
});

test('곰돌이 상태는 API 사용자 상태 네 가지뿐이다', () => {
  // 웹 클라이언트 USER_STATUSES (status online·offline + custom_status ONLINE·AWAY·DO_NOT_DISTURB)
  assert.deepEqual(Object.keys(BEAR_STATES).sort(), [
    'away',
    'do_not_disturb',
    'offline',
    'online',
  ]);
});

test('곰돌이 상태 · 일러스트마다 눈 모양과 팔레트에 있는 색만 쓴다', () => {
  const sprites = bearSprites();
  const colors = new Set(Object.values(BEAR_PALETTE));
  for (const [name, { eyes, rig, fx }] of Object.entries({
    ...sprites.states,
    ...sprites.poses,
  })) {
    assert.ok(sprites.eyes[eyes], `${name}: 없는 눈 ${eyes}`);
    for (const [part, paints] of [...rig, ...fx]) {
      assert.ok(paints.length > 0, `${name}/${part}: 빈 레이어`);
      for (const [fill] of paints) assert.ok(colors.has(fill), fill);
    }
  }
  assert.deepEqual(Object.keys(sprites.states), Object.keys(BEAR_STATES));
  assert.deepEqual(Object.keys(sprites.poses), Object.keys(BEAR_POSES));
});
