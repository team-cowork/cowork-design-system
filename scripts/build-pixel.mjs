/**
 * 픽셀 아이콘(16 그리드)과 픽셀 곰돌이(32 캔버스) 원본.
 * 도형 연산 목록을 격자로 그린 뒤, 가로로 이어진 칸을 하나의 사각형 path로 합쳐 SVG path를 만든다.
 *
 *   ['f', x, y, w, h]    채우기
 *   ['o', x, y, w, h]    1칸 테두리
 *   ['c', x, y, w, h]    모서리 한 칸을 뺀 테두리 (픽셀식 둥근 모서리)
 *   ['x', x, y, w, h]    지우기
 *   ['p', x, y]          점 하나
 *   ['s', x, y, rows]    문자열 스프라이트 (곰돌이 전용, '.'은 빈칸)
 *
 * 곰돌이 연산은 마지막 인자로 팔레트 글자를 받는다. 결과는 packages/web/src 아래 TSX/TS로 쓴다.
 */
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);

export function raster(ops, size, ink = 1) {
  const grid = Array.from({ length: size }, () => new Array(size).fill(0));
  const set = (x, y, v) => {
    if (x >= 0 && y >= 0 && x < size && y < size) grid[y][x] = v;
  };
  for (const op of ops) {
    const [t] = op;
    if (t === 's') {
      const [, x, y, rows] = op;
      rows.forEach((row, j) =>
        [...row].forEach((c, i) => c !== '.' && set(x + i, y + j, c)),
      );
      continue;
    }
    if (t === 'p') {
      const [, x, y, c = ink] = op;
      set(x, y, c);
      continue;
    }
    const [, x, y, w, h, c = ink] = op;
    if (t === 'f' || t === 'x') {
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) set(x + i, y + j, t === 'f' ? c : 0);
    } else if (t === 'o' || t === 'c') {
      for (let i = 0; i < w; i++) (set(x + i, y, c), set(x + i, y + h - 1, c));
      for (let j = 0; j < h; j++) (set(x, y + j, c), set(x + w - 1, y + j, c));
      if (t === 'c')
        for (const [a, b] of [
          [x, y],
          [x + w - 1, y],
          [x, y + h - 1],
          [x + w - 1, y + h - 1],
        ])
          set(a, b, 0);
    } else throw new Error(`Unknown op: ${t}`);
  }
  return grid;
}

/** 같은 값이 가로로 이어진 칸을 사각형 하나로 합친 path */
export function toPath(grid, match) {
  let d = '';
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      if (!match(row[x])) {
        x++;
        continue;
      }
      const start = x;
      while (x < row.length && row[x] === row[start]) x++;
      d += `M${start} ${y}h${x - start}v1h-${x - start}z`;
    }
  });
  return d;
}

/* ------------------------------------------------------------------ */
/* 아이콘                                                              */
/* ------------------------------------------------------------------ */

const loop = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).flat();
/** 왼쪽 위 → 오른쪽 아래 사선. 오른쪽 한 칸을 비워 아래 그림과 떨어뜨린다 */
const slash = () => [
  ...loop(14, (i) => [['x', 2 + i, 1 + i, 1, 1]]),
  ...loop(14, (i) => [['p', 1 + i, 1 + i]]),
];
const roundCircle = (x, y, s) => [
  ['c', x, y, s, s],
  ['p', x + 1, y + 1],
  ['p', x + s - 2, y + 1],
  ['p', x + 1, y + s - 2],
  ['p', x + s - 2, y + s - 2],
];

const camera = [
  ['o', 1, 4, 14, 10],
  ['f', 5, 2, 6, 2],
  ['c', 5, 6, 6, 6],
  ['p', 6, 7],
  ['p', 9, 7],
  ['p', 6, 10],
  ['p', 9, 10],
  ['p', 12, 6],
];
const eye = [
  ['f', 5, 3, 6, 1],
  ['f', 3, 4, 2, 1],
  ['f', 11, 4, 2, 1],
  ['p', 2, 5],
  ['p', 13, 5],
  ['f', 1, 6, 1, 4],
  ['f', 14, 6, 1, 4],
  ['p', 2, 10],
  ['p', 13, 10],
  ['f', 3, 11, 2, 1],
  ['f', 11, 11, 2, 1],
  ['f', 5, 12, 6, 1],
  ['f', 6, 6, 4, 4],
  ['x', 6, 6, 1, 1],
  ['x', 9, 6, 1, 1],
  ['x', 6, 9, 1, 1],
  ['x', 9, 9, 1, 1],
];
const mic = [
  ['c', 5, 1, 6, 9],
  ['f', 3, 7, 1, 3],
  ['f', 12, 7, 1, 3],
  ['p', 4, 10],
  ['p', 11, 10],
  ['f', 5, 11, 6, 1],
  ['f', 7, 12, 2, 2],
  ['f', 4, 14, 8, 1],
];

export const ICONS = {
  alert: [
    ['f', 7, 1, 2, 1],
    ...loop(6, (i) => [
      ['f', 6 - i, 2 * (i + 1), 1, 2],
      ['f', 9 + i, 2 * (i + 1), 1, 2],
    ]),
    ['f', 1, 14, 14, 1],
    ['f', 7, 5, 2, 5],
    ['f', 7, 11, 2, 2],
  ],
  archive: [
    ['o', 1, 2, 14, 3],
    ['f', 2, 5, 1, 9],
    ['f', 13, 5, 1, 9],
    ['f', 2, 13, 12, 1],
    ['f', 6, 7, 4, 1],
  ],
  'arrow-left': [
    ['f', 3, 7, 11, 2],
    ...loop(5, (i) => [
      ['f', 6 - i, 3 + i, 2, 1],
      ['f', 6 - i, 12 - i, 2, 1],
    ]),
  ],
  'arrow-right': [
    ['f', 2, 7, 11, 2],
    ...loop(5, (i) => [
      ['f', 8 + i, 3 + i, 2, 1],
      ['f', 8 + i, 12 - i, 2, 1],
    ]),
  ],
  bell: [
    ['f', 7, 1, 2, 1],
    ['f', 6, 2, 4, 1],
    ['p', 5, 3],
    ['p', 10, 3],
    ['f', 4, 4, 1, 6],
    ['f', 11, 4, 1, 6],
    ['p', 3, 10],
    ['p', 12, 10],
    ['f', 2, 11, 12, 1],
    ['f', 7, 13, 2, 1],
  ],
  calendar: [
    ['o', 2, 3, 12, 11],
    ['f', 2, 3, 12, 3],
    ['f', 5, 1, 1, 2],
    ['f', 10, 1, 1, 2],
    ['f', 4, 8, 2, 2],
    ['f', 7, 8, 2, 2],
    ['f', 10, 8, 2, 2],
    ['f', 4, 11, 2, 2],
    ['f', 7, 11, 2, 2],
  ],
  camera,
  'camera-off': [...camera, ...slash()],
  chat: [
    ['c', 1, 2, 14, 10],
    ['f', 4, 12, 1, 2],
    ['p', 5, 12],
    ['f', 4, 6, 2, 2],
    ['f', 7, 6, 2, 2],
    ['f', 10, 6, 2, 2],
  ],
  check: [
    ...loop(4, (i) => [['f', 2 + i, 8 + i, 1, 2]]),
    ...loop(8, (i) => [['f', 6 + i, 10 - i, 1, 2]]),
  ],
  'chevron-down': loop(4, (i) => [
    ['f', 4 + i, 5 + i, 1, 2],
    ['f', 11 - i, 5 + i, 1, 2],
  ]),
  'chevron-left': [
    ...loop(4, (i) => [['f', 9 - i, 4 + i, 2, 1]]),
    ...loop(4, (i) => [['f', 6 + i, 8 + i, 2, 1]]),
  ],
  'chevron-right': [
    ...loop(4, (i) => [['f', 5 + i, 4 + i, 2, 1]]),
    ...loop(4, (i) => [['f', 8 - i, 8 + i, 2, 1]]),
  ],
  close: [
    ...loop(10, (i) => [
      ['p', 3 + i, 3 + i],
      ['p', 12 - i, 3 + i],
    ]),
    ...loop(9, (i) => [
      ['p', 4 + i, 3 + i],
      ['p', 11 - i, 3 + i],
    ]),
  ],
  copy: [
    ['o', 5, 1, 10, 10],
    ['x', 1, 5, 10, 10],
    ['o', 1, 5, 10, 10],
  ],
  download: [
    ['f', 7, 1, 2, 11],
    ['f', 1, 13, 14, 1],
    ['f', 1, 11, 1, 2],
    ['f', 14, 11, 1, 2],
    ...loop(4, (i) => [
      ['f', 3 + i, 6 + i, 1, 2],
      ['f', 12 - i, 6 + i, 1, 2],
    ]),
  ],
  edit: [
    ...loop(8, (i) => [['f', 3 + i, 11 - i, 2, 2]]),
    ['p', 2, 13],
    ['p', 3, 13],
    ['p', 2, 12],
    ['f', 12, 2, 2, 2],
  ],
  eye,
  'eye-off': [...eye, ...slash()],
  file: [
    ['f', 3, 1, 6, 1],
    ['f', 3, 1, 1, 14],
    ['f', 3, 14, 10, 1],
    ['f', 12, 5, 1, 10],
    ['p', 9, 2],
    ['p', 10, 3],
    ['p', 11, 4],
    ['f', 8, 1, 1, 5],
    ['f', 8, 5, 4, 1],
    ['f', 5, 8, 6, 1],
    ['f', 5, 11, 6, 1],
  ],
  filter: [
    ['f', 1, 2, 14, 1],
    ...loop(5, (i) => [
      ['p', 1 + i, 3 + i],
      ['p', 14 - i, 3 + i],
    ]),
    ['f', 6, 8, 1, 6],
    ['f', 9, 8, 1, 4],
    ['p', 8, 12],
    ['p', 7, 13],
  ],
  folder: [
    ['f', 1, 3, 5, 1],
    ['p', 6, 4],
    ['f', 7, 5, 8, 1],
    ['f', 1, 4, 1, 10],
    ['f', 14, 5, 1, 9],
    ['f', 1, 13, 14, 1],
    ['f', 2, 7, 12, 1],
  ],
  'git-pull-request': [
    ['o', 2, 1, 3, 3],
    ['f', 3, 4, 1, 7],
    ['o', 2, 11, 3, 3],
    ['o', 11, 11, 3, 3],
    ['f', 12, 4, 1, 7],
    ['f', 8, 3, 4, 1],
    ['p', 9, 2],
    ['p', 9, 4],
    ['p', 12, 3],
  ],
  globe: [
    ...roundCircle(1, 1, 14),
    ['f', 5, 3, 1, 10],
    ['f', 10, 3, 1, 10],
    ['p', 6, 2],
    ['p', 9, 2],
    ['p', 6, 13],
    ['p', 9, 13],
    ['f', 2, 7, 12, 1],
  ],
  hash: [
    ['f', 5, 2, 1, 12],
    ['f', 10, 2, 1, 12],
    ['f', 2, 5, 12, 1],
    ['f', 2, 10, 12, 1],
  ],
  headphones: [
    ['f', 4, 2, 8, 1],
    ['p', 3, 3],
    ['p', 12, 3],
    ['f', 2, 4, 1, 5],
    ['f', 13, 4, 1, 5],
    ['f', 2, 9, 3, 5],
    ['f', 11, 9, 3, 5],
  ],
  history: [
    ...roundCircle(1, 1, 14),
    ['x', 1, 3, 1, 3],
    ['f', 0, 4, 3, 1],
    ['p', 1, 5],
    ['f', 7, 4, 1, 5],
    ['f', 8, 8, 3, 1],
  ],
  home: [
    ...loop(7, (i) => [
      ['p', 7 - i, 1 + i],
      ['p', 8 + i, 1 + i],
    ]),
    ['f', 3, 7, 1, 7],
    ['f', 12, 7, 1, 7],
    ['f', 3, 13, 10, 1],
    ['f', 6, 9, 1, 4],
    ['f', 9, 9, 1, 4],
    ['f', 6, 9, 4, 1],
  ],
  kanban: [
    ['c', 1, 2, 14, 12],
    ['f', 3, 4, 2, 7],
    ['f', 7, 4, 2, 4],
    ['f', 11, 4, 2, 6],
  ],
  lock: [
    ['f', 5, 2, 6, 1],
    ['f', 4, 3, 1, 4],
    ['f', 11, 3, 1, 4],
    ['f', 3, 7, 10, 7],
    ['x', 7, 9, 2, 3],
  ],
  mic,
  'mic-off': [...mic, ...slash()],
  monitor: [
    ['o', 1, 2, 14, 9],
    ['f', 7, 11, 2, 2],
    ['f', 4, 13, 8, 1],
  ],
  more: [
    ['f', 2, 7, 2, 2],
    ['f', 7, 7, 2, 2],
    ['f', 12, 7, 2, 2],
  ],
  paperclip: [
    ['c', 4, 1, 7, 14],
    ['f', 7, 4, 1, 8],
  ],
  phone: [
    ['f', 2, 1, 4, 4],
    ['x', 2, 1, 1, 1],
    ...loop(6, (i) => [['f', 3 + i, 5 + i, 2, 2]]),
    ['f', 10, 10, 4, 4],
    ['x', 13, 13, 1, 1],
  ],
  pin: [
    ['f', 5, 1, 6, 2],
    ['f', 6, 3, 4, 4],
    ['f', 3, 7, 10, 2],
    ['f', 7, 9, 2, 5],
  ],
  plus: [
    ['f', 7, 2, 2, 12],
    ['f', 2, 7, 12, 2],
  ],
  refresh: [
    ...roundCircle(2, 2, 12),
    ['x', 10, 1, 4, 4],
    ['f', 9, 0, 1, 5],
    ['f', 10, 1, 1, 3],
    ['p', 11, 2],
  ],
  reply: [
    ['f', 2, 5, 9, 2],
    ['f', 11, 6, 2, 1],
    ['f', 12, 7, 2, 5],
    ...[
      [4, 2],
      [5, 2],
      [3, 3],
      [4, 3],
      [2, 4],
      [3, 4],
      [1, 5],
      [1, 6],
      [2, 7],
      [3, 7],
      [3, 8],
      [4, 8],
      [4, 9],
      [5, 9],
    ].map(([x, y]) => ['p', x, y]),
  ],
  search: [
    ...roundCircle(2, 2, 9),
    ...loop(4, (i) => [['f', 10 + i, 10 + i, 1, 2]]),
  ],
  send: [
    ['f', 2, 2, 1, 13],
    ['f', 3, 8, 6, 1],
    ['p', 14, 8],
    ...loop(6, (i) => [
      ['f', 2 + 2 * i, 2 + i, 2, 1],
      ['f', 2 + 2 * i, 14 - i, 2, 1],
    ]),
  ],
  settings: [
    ['c', 3, 3, 10, 10],
    ['c', 6, 6, 4, 4],
    ['f', 7, 1, 2, 2],
    ['f', 7, 13, 2, 2],
    ['f', 1, 7, 2, 2],
    ['f', 13, 7, 2, 2],
    ['f', 2, 2, 2, 2],
    ['f', 12, 2, 2, 2],
    ['f', 2, 12, 2, 2],
    ['f', 12, 12, 2, 2],
  ],
  'smile-plus': [
    ['c', 0, 4, 11, 11],
    ['p', 1, 5],
    ['p', 9, 5],
    ['p', 1, 13],
    ['p', 9, 13],
    ['f', 3, 7, 1, 2],
    ['f', 7, 7, 1, 2],
    ['p', 2, 10],
    ['p', 8, 10],
    ['f', 3, 11, 5, 1],
    ['f', 13, 0, 1, 5],
    ['f', 11, 2, 5, 1],
  ],
  trash: [
    ['f', 5, 1, 6, 1],
    ['p', 5, 2],
    ['p', 10, 2],
    ['f', 1, 3, 14, 1],
    ['f', 3, 4, 1, 10],
    ['f', 12, 4, 1, 10],
    ['f', 3, 14, 10, 1],
    ['f', 6, 6, 1, 6],
    ['f', 9, 6, 1, 6],
  ],
  'user-plus': [
    ['c', 3, 1, 6, 6],
    ['f', 3, 8, 6, 1],
    ['p', 2, 9],
    ['p', 9, 9],
    ['f', 1, 10, 1, 4],
    ['f', 10, 10, 1, 4],
    ['f', 1, 14, 10, 1],
    ['f', 13, 4, 1, 5],
    ['f', 11, 6, 5, 1],
  ],
  users: [
    ['c', 3, 2, 5, 5],
    ['f', 3, 8, 5, 1],
    ['p', 2, 9],
    ['p', 8, 9],
    ['f', 1, 10, 1, 3],
    ['f', 9, 10, 1, 3],
    ['f', 1, 13, 9, 1],
    ['c', 10, 3, 4, 4],
    ['f', 11, 8, 2, 1],
    ['p', 13, 9],
    ['f', 14, 10, 1, 3],
    ['f', 11, 13, 4, 1],
  ],
};

export const iconPath = (name) =>
  toPath(raster(ICONS[name], 16), (v) => v === 1);

const pascal = (name) =>
  name
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');

function iconFile(name) {
  return `// Generated by scripts/build-pixel.mjs. Do not edit.
import { Icon, type IconProps } from './icon.js';

export const ${pascal(name)}Icon = (p: IconProps) => (
  <Icon {...p}>
    <path d="${iconPath(name)}" />
  </Icon>
);
`;
}

/* ------------------------------------------------------------------ */
/* 곰돌이                                                              */
/* ------------------------------------------------------------------ */

/** 브랜드 시트의 곰돌이(라벤더 몸통 + 빨간 후드)를 24×24로 옮긴 몸. 눈은 레이어로 따로 그린다 */
const BODY_ROWS = [
  '........................',
  '..KKK..............KKK..',
  '.KBbBK............KBbBK.',
  '.KBbbBrrrrrrrrrrrrBbbBK.',
  '..KBrRRRRRRRRRRRRRRrBK..',
  '...rRRRRRRRRRRRRRRRRr...',
  '..rRRRRBBBBBBBBBBRRRRr..',
  '..rRRBBBBBBBBBBBBBBRRr..',
  '.rRRBBBBBBBBBBBBBBBBRRr.',
  '.rRRBBBBBBBBBBBBBBBBRRr.',
  '.rRRBBBBBBBBBBBBBBBBRRr.',
  '.rRRBBBBBWWWWWWBBBBBRRr.',
  '.rRRBBBBWWWNNWWWBBBBRRr.',
  '.rRRBBBBWWWWWWWWBBBBRRr.',
  '.rRRRBBBBWWWWWWBBBBRRRr.',
  '.rRRRRBBBBBBBBBBBBRRRRr.',
  '.rRRRRRRRRRRRRRRRRRRRRr.',
  '..rRRRRRRRRRrRRRRRRRRr..',
  '..rrrrrrrrrrrrrrrrrrrr..',
  '...KBBBBBWWWWWWBBBBBK...',
  '...KBBBBWWWWWWWWBBBBK...',
  '..KBBBBBBWWWWWWBBBBBBK..',
  '..KBBbbBBKKKKKKBBbbBBK..',
  '...KKKKKK......KKKKKK...',
];

export const BEAR_PALETTE = {
  K: '#2e3366', // 외곽선 · 안경 · 헤드폰
  B: '#7b8cde', // 몸통 (bear.500)
  b: '#c5cdf4', // 귀 안쪽 · 발바닥 (bear.200)
  R: '#f1505d', // 후드 (red.500)
  r: '#c23645', // 후드 외곽선
  W: '#f4f6fe', // 주둥이 · 배
  E: '#24203a', // 눈
  N: '#e03a4c', // 코
  p: '#f59aaa', // 볼터치
  L: '#5a62a0', // 헤드폰 하이라이트 · 노트북 테두리
  M: '#ffffff', // 머그컵 · 말풍선
  Y: '#ffc83d', // 반짝이 · 전구
  y: '#f29e0c', // 전구 테두리 · 빛줄기
};

const Z = ['KKKK', '..K.', '.K..', 'KKKK'];
const SPARK = ['..Y..', '..Y..', 'YYMYY', '..Y..', '..Y..'];
const SPARK_S = ['.Y.', 'YMY', '.Y.'];
const PAW = ['.KK.', 'KBBK', '.KK.'];

const BEAR_BODY = [
  ['s', 4, 7, BODY_ROWS],
  ['p', 9, 19, 'p'],
  ['p', 10, 19, 'p'],
  ['p', 21, 19, 'p'],
  ['p', 22, 19, 'p'],
];
const BEAR_EYES = {
  open: [
    ['f', 11, 16, 2, 2, 'E'],
    ['f', 19, 16, 2, 2, 'E'],
  ],
  lids: [
    ['f', 11, 16, 2, 1, 'B'],
    ['f', 19, 16, 2, 1, 'B'],
    ['f', 11, 17, 2, 1, 'E'],
    ['f', 19, 17, 2, 1, 'E'],
  ],
  closed: [
    ['f', 11, 17, 2, 1, 'E'],
    ['f', 19, 17, 2, 1, 'E'],
    ['p', 10, 16, 'K'],
    ['p', 21, 16, 'K'],
  ],
  happy: [
    ['f', 11, 16, 2, 1, 'E'],
    ['p', 10, 17, 'E'],
    ['p', 13, 17, 'E'],
    ['f', 19, 16, 2, 1, 'E'],
    ['p', 18, 17, 'E'],
    ['p', 21, 17, 'E'],
  ],
};

/**
 * 사용자 상태별 소품. API(`status` online·offline + `custom_status` ONLINE·AWAY·DO_NOT_DISTURB)와
 * 웹 클라이언트 `UserStatus`에 있는 네 가지만 둔다. API에 없는 상태는 만들지 않는다.
 * rig는 몸과 함께 움직이고, fx는 착지 뒤에 나타나는 효과다.
 */
export const BEAR_STATES = {
  // 기본 상태라 소품 없이 민트 바탕 + 기본 표정만 쓴다. 다른 상태는 모두 소품이 있어 구분된다.
  online: {
    eyes: 'open',
    rig: {},
    fx: {},
  },
  // 방해 금지: 브랜드 시트의 집중 모드 포즈 (헤드폰 + 노트북)
  do_not_disturb: {
    eyes: 'open',
    rig: {
      phones: [
        ['f', 10, 8, 12, 1, 'K'],
        ['f', 8, 9, 2, 1, 'K'],
        ['f', 22, 9, 2, 1, 'K'],
        ['f', 7, 10, 1, 3, 'K'],
        ['f', 24, 10, 1, 3, 'K'],
        ['f', 4, 13, 4, 7, 'K'],
        ['f', 7, 14, 1, 5, 'R'],
        ['f', 24, 13, 4, 7, 'K'],
        ['f', 24, 14, 1, 5, 'R'],
        ['f', 5, 14, 1, 2, 'L'],
        ['f', 26, 14, 1, 2, 'L'],
      ],
      laptop: [
        ['f', 9, 24, 14, 7, 'K'],
        ['f', 9, 24, 14, 1, 'L'],
        ['f', 15, 26, 3, 1, 'M'],
        ['p', 14, 27, 'M'],
        ['p', 14, 28, 'M'],
        ['f', 15, 29, 3, 1, 'M'],
      ],
      'paw-l': [['s', 8, 22, PAW]],
      'paw-r': [['s', 20, 22, PAW]],
    },
    fx: {},
  },
  // 자리 비움: 브랜드 시트의 휴식 모드 포즈 (감은 눈 + 머그컵 + Z)
  away: {
    eyes: 'closed',
    rig: {
      mug: [
        ['f', 12, 24, 7, 7, 'M'],
        ['o', 12, 24, 7, 7, 'K'],
        ['f', 13, 26, 5, 2, 'R'],
        ['f', 19, 26, 2, 1, 'K'],
        ['f', 20, 27, 1, 2, 'K'],
        ['f', 19, 29, 2, 1, 'K'],
      ],
    },
    fx: {
      'z z1': [['s', 23, 4, Z]],
      'z z2': [['s', 23, 4, Z]],
      'z z3': [['s', 23, 4, Z]],
    },
  },
  offline: { eyes: 'closed', rig: {}, fx: {} },
};

/** 상태가 아닌 일러스트. 완료 축하(토스트)와 빈 화면에만 쓴다. */
export const BEAR_POSES = {
  celebrate: {
    eyes: 'happy',
    rig: {},
    fx: {
      'spark s1': [['s', 1, 3, SPARK]],
      'spark s2': [['s', 25, 1, SPARK]],
      'spark s3': [['s', 27, 12, SPARK_S]],
      'spark s4': [['s', 1, 13, SPARK_S]],
    },
  },
  idea: {
    eyes: 'open',
    rig: {
      bulb: [
        ['c', 13, 0, 6, 6, 'y'],
        ['f', 14, 1, 4, 4, 'Y'],
        ['p', 14, 1, 'M'],
        ['p', 15, 2, 'M'],
        ['f', 14, 6, 4, 1, 'K'],
        ['f', 15, 7, 2, 1, 'K'],
      ],
    },
    fx: {
      ray: [
        ['f', 10, 2, 2, 1, 'y'],
        ['f', 20, 2, 2, 1, 'y'],
        ['p', 11, 5, 'y'],
        ['p', 20, 5, 'y'],
      ],
    },
  },
};

/** 레이어 하나를 [색, path] 목록으로 */
export function bearLayer(ops) {
  const grid = raster(ops, 32);
  const colors = [...new Set(grid.flat().filter((c) => c !== 0))];
  return colors.map((c) => [BEAR_PALETTE[c], toPath(grid, (v) => v === c)]);
}

const mapValues = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v)]));

const sprite = ({ eyes, rig, fx }) => ({
  eyes,
  rig: Object.entries(rig).map(([part, ops]) => [part, bearLayer(ops)]),
  fx: Object.entries(fx).map(([part, ops]) => [part, bearLayer(ops)]),
});

export function bearSprites() {
  return {
    body: bearLayer(BEAR_BODY),
    eyes: mapValues(BEAR_EYES, bearLayer),
    states: mapValues(BEAR_STATES, sprite),
    poses: mapValues(BEAR_POSES, sprite),
  };
}

function bearFile() {
  return `// Generated by scripts/build-pixel.mjs. Do not edit.

/** [fill, path] */
export type BearPaint = readonly [string, string];
/** [레이어 이름(공백으로 여러 클래스), paints] */
export type BearPart = readonly [string, readonly BearPaint[]];

/** 32×32 캔버스의 상태 타일. 모서리를 두 계단으로 깎은 사각형 */
export const BEAR_TILE_PATH = 'M2 0h28v1h1v1h1v28h-1v1h-1v1h-28v-1h-1v-1h-1v-28h1v-1h1z';

export const BEAR_SPRITES = ${JSON.stringify(bearSprites(), null, 2)} as const;
`;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = (path, text) =>
    writeFileSync(new URL(`packages/web/src/${path}`, root), text);
  for (const name of Object.keys(ICONS))
    out(`icons/${name}-icon.tsx`, iconFile(name));
  out('bear/bear-sprites.ts', bearFile());
  console.log(
    `pixel → ${Object.keys(ICONS).length} icons, bear sprites (packages/web/src)`,
  );
}
