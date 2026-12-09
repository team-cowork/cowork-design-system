import assert from 'node:assert/strict';
import { test } from 'node:test';

import { buildCss, buildDart, loadTokens } from './build-tokens.mjs';

const tokens = loadTokens();
const keys = (tree) =>
  Object.keys(tree.semantic).filter((key) => !key.startsWith('$'));

test('라이트와 다크는 같은 시맨틱 토큰을 모두 정의한다', () => {
  assert.deepEqual(keys(tokens.dark).sort(), keys(tokens.light).sort());
});

test('CSS: 라이트는 :root, 다크는 .dark에서 기본 팔레트를 참조한다', () => {
  const css = buildCss(tokens);
  const [rootBlock, darkBlock] = css.split('.dark {');
  assert.match(rootBlock, /--cowork-primitive-red-500: #f1505d;/);
  assert.match(
    rootBlock,
    /--cowork-semantic-secondary: var\(--cowork-primitive-bear-600\);/,
  );
  assert.match(
    darkBlock,
    /--cowork-semantic-background: var\(--cowork-primitive-neutral-900\);/,
  );
  assert.match(
    rootBlock,
    /--cowork-typography-display-small-font-size: 1.625rem;/,
  );
  assert.match(
    css,
    /@utility typography-label-small \{[^}]*var\(--cowork-typography-label-small-font-size\)[^}]*var\(--font-weight-semibold\)/,
  );
  assert.doesNotMatch(
    css,
    /--text-/,
    '글꼴 크기가 text-* 유틸리티로 노출되면 색 클래스와 충돌한다',
  );
});

test('CSS: 픽셀 서체·자간·radius·모션을 테마로 노출한다', () => {
  const css = buildCss(tokens);
  assert.match(css, /--font-cowork: Pretendard, 'Pretendard Variable'/);
  assert.match(css, /--font-cowork-pixel: Silkscreen/);
  assert.match(
    css,
    /@utility typography-pixel-label \{\s*font-family: var\(--font-cowork-pixel\);[^}]*letter-spacing: 0.04em;/,
  );
  assert.match(
    css,
    /@utility typography-display-small \{[^}]*letter-spacing: -0.02em;/,
  );
  assert.match(css, /--radius-cowork-md: var\(--cowork-radius-md\);/);
  assert.match(css, /--cowork-duration-character: 680ms;/);
  assert.match(
    css,
    /--cowork-easing-overshoot: cubic-bezier\(0.34, 1.56, 0.64, 1\);/,
  );
  assert.match(css, /--ease-cowork-out: var\(--cowork-easing-out\);/);
  assert.match(
    css,
    /--color-cowork-status-do-not-disturb: var\(--cowork-primitive-status-do-not-disturb\);/,
  );
});

test('Dart: 같은 원본에서 Color 상수와 TextStyle, 모션을 만든다', () => {
  const dart = buildDart(tokens);
  assert.match(dart, /static const Color red500 = Color\(0xFFF1505D\);/);
  assert.match(
    dart,
    /class CoworkDarkColors \{[^}]*secondary = CoworkPrimitiveColors\.bear300;/,
  );
  assert.match(dart, /static const double s4 = 4\.0;/);
  assert.match(dart, /static const double md = 10\.0;/);
  assert.match(dart, /height: 35 \/ 26,/);
  assert.match(dart, /letterSpacing: -0.52,/);
  assert.match(dart, /fontFamily: pixelFontFamily,/);
  assert.match(
    dart,
    /static const Duration character = Duration\(milliseconds: 680\);/,
  );
  assert.match(
    dart,
    /static const Cubic easeOvershoot = Cubic\(0.34, 1.56, 0.64, 1.00\);/,
  );
});

test('존재하지 않는 토큰을 참조하면 빌드가 실패한다', () => {
  const broken = structuredClone(tokens);
  broken.dark.semantic.primary.$value = '{color.red.450}';
  assert.throws(
    () => buildCss(broken),
    /Unknown token reference: \{color\.red\.450\}/,
  );
  assert.throws(() => buildDart(broken), /Unknown token reference/);
});
