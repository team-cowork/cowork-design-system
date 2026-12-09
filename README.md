# Cowork Design System

웹과 앱이 함께 쓰는 Cowork 디자인 시스템입니다. 토큰 원본은 `tokens/*.json` 하나이고, 여기서 웹용 CSS와 앱용 Dart를 만듭니다. 픽셀 아이콘과 픽셀 곰돌이는 `scripts/build-pixel.mjs`의 그리드 정의에서 만듭니다.

```
tokens/                    원본 토큰 (색, 라이트·다크 시맨틱, 글꼴, 간격·둥글기·노치·크기, 모션)
scripts/build-tokens.mjs   tokens → CSS, Dart 생성
scripts/build-pixel.mjs    픽셀 아이콘(16 그리드) · 곰돌이 스프라이트(32 캔버스) 생성
packages/web/              @team-cowork/design-system (npm): 토큰 CSS, 아이콘, 곰돌이, React 컴포넌트, Storybook
packages/flutter/          cowork_design_tokens (git 의존성): Dart 토큰
```

## 디자인 원칙

원티드처럼 정돈된 바탕에 빨강 한 가지만 포인트로 쓰고, 친근함은 픽셀 아이콘과 곰돌이가 맡습니다.

- **바탕은 조용하게.** 라이트가 기본입니다. 회색은 곰돌이 라벤더 기운을 살짝 섞었고, 다크는 남색 계열입니다.
- **빨강(`red.500` #F1505D)은 한 화면에 한 번.** 주요 버튼, 안 읽은 수, 현재 위치에만 씁니다. 선택 상태와 넓은 면은 곰돌이 라벤더(`secondary`)가 맡습니다.
- **곰돌이는 순간에.** 상태 표시, 빈 화면, 완료 축하에만 나옵니다. 상태마다 바탕색 · 소품 · 표정을 한꺼번에 바꿔 32px에서도 구분됩니다.
- **상태는 API에 있는 것만.** `StatusBear`는 서버 `status`(online · offline)와 `custom_status`(ONLINE · AWAY · DO_NOT_DISTURB)를 합친 웹 클라이언트 `UserStatus` 네 가지(`online` · `away` · `do_not_disturb` · `offline`)만 받습니다. 축하 · 빈 화면 곰돌이는 상태가 아니라 `BearIllustration`으로 따로 둡니다.
- **픽셀은 8의 배수로.** 아이콘은 16 · 24 · 32px, 곰돌이는 32의 배수(32 · 64 · 96 · 128 · 192)만 씁니다.
- **모서리는 2px 계단 하나.** 버튼 · 입력창 · 메뉴 · 토스트 · 모달 · 패널 모두 둥근 모서리 대신 `pixel-notch`(2px 계단)로 깎습니다. 테두리는 바깥 면을 테두리 색으로 칠하고 1px 안쪽 면을 같은 2px 계단으로 깎아 덮어 그리고, 그림자는 깎인 모양을 따라가는 `pixel-shadow`를 바깥 래퍼에 줍니다. 포커스는 잘리지 않게 안쪽에 그립니다.
- **모션은 [애니메이션 12가지 기본 원칙](https://www.clipstudio.net/kr/animation/12-principles/)을 따릅니다.** 곰돌이 상태 전환은 웅크림 → 상승 → 정점에서 교체 → 착지 → 출렁임 순서이고, UI는 타이밍 · 슬로우 인/아웃 · 팔로우 스루만 가볍게 씁니다. `prefers-reduced-motion`이면 반복 동작을 끕니다.

## 명령어

| 명령             | 하는 일                                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| `pnpm install`   | 의존성 설치                                                                                                     |
| `pnpm tokens`    | `tokens/*.json`으로 `packages/web/src/styles/tokens.css`, `packages/flutter/lib/cowork_design_tokens.dart` 생성 |
| `pnpm pixel`     | `packages/web/src/icons/*-icon.tsx`, `packages/web/src/bear/bear-sprites.ts` 생성                               |
| `pnpm test`      | 토큰 · 픽셀 빌드 검증                                                                                           |
| `pnpm storybook` | Storybook 실행 (http://localhost:6006)                                                                          |
| `pnpm build`     | 토큰 생성 후 웹 패키지를 `packages/web/dist`로 빌드                                                             |

토큰을 바꿀 때는 JSON만 고치고 `pnpm tokens`로 생성 파일을 함께 커밋합니다. 아이콘과 곰돌이는 `scripts/build-pixel.mjs`의 정의를 고치고 `pnpm pixel`을 돌립니다. 생성 파일은 직접 고치지 않습니다. 단, `icon.tsx`, `github-icon.tsx`, `cowork-logo.tsx`는 손으로 관리합니다.

## 웹에서 사용하기

```sh
pnpm add @team-cowork/design-system
```

```css
/* app/globals.css */
@import 'tailwindcss';
@import '@team-cowork/design-system/theme.css';
```

```ts
// next.config.ts
experimental: {
  optimizePackageImports: ['@team-cowork/design-system'],
},
```

```tsx
import {
  BearIllustration,
  Button,
  Counter,
  PlusIcon,
  StatusBear,
} from '@team-cowork/design-system';

// status는 웹 클라이언트 resolveUserStatus(user) 결과를 그대로 넘긴다
<StatusBear status="do_not_disturb" size={32} />  // online · away · do_not_disturb · offline
<BearIllustration pose="celebrate" size={32} />   // 완료 축하 토스트 · 빈 화면(idea)
<Counter value={3} label="안 읽은 메시지" />
```

- `theme.css`가 토큰 변수, Tailwind 테마(`bg-primary`, `typography-label-small`, `ease-cowork-overshoot` 등), 픽셀 유틸리티(`pixel-notch` · `pixel-notch-xs` · `pixel-shadow`), 곰돌이 · 로더 · 토스트 모션, 패키지 컴포넌트의 클래스 스캔(`@source`)을 모두 포함합니다.
- 다크 모드는 `<html class="dark">`로 켭니다. 기본은 라이트입니다.
- 글꼴 파일은 패키지에 없습니다. 쓰는 쪽에서 [Pretendard](https://github.com/orioncactus/pretendard)와 짧은 영문 라벨용 [Silkscreen](https://fonts.google.com/specimen/Silkscreen)을 불러옵니다.

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
/>
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&display=swap"
/>
```

## 앱에서 사용하기

```yaml
dependencies:
  cowork_design_tokens:
    git:
      url: https://github.com/team-cowork/cowork-design-system
      path: packages/flutter
      ref: v0.2.0
```

```dart
import 'package:cowork_design_tokens/cowork_design_tokens.dart';

CoworkLightColors.primary;
CoworkTypography.labelSmall;   // 영문 픽셀 라벨은 CoworkTypography.pixelLabel (숫자에는 쓰지 않음)
CoworkSpacing.s16;
CoworkRadius.md;
CoworkMotion.character;        // Duration(milliseconds: 680)
CoworkMotion.easeOvershoot;    // Cubic
```

## 0.1 → 0.2 바뀐 점

값을 크게 바꾼 버전이라 minor 버전(`v0.2.0`)으로 배포했습니다. 시맨틱 토큰 이름과 컴포넌트 API는 아래를 빼고 그대로입니다.

| 항목                    | 0.1                                      | 0.2                                                                                                                                                                        |
| ----------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 브랜드 빨강             | `red.500` #f04452                        | `red.500` #f1505d (브랜드 시트 값)                                                                                                                                         |
| `secondary`             | 진한 빨강 `red.700`                      | 곰돌이 라벤더 `bear.600` (다크 `bear.300`)                                                                                                                                 |
| `tertiary-*`            | 파랑                                     | 삭제. 주의 · 휴식은 새 `warning-*`                                                                                                                                         |
| 새 시맨틱               |                                          | `success-container`, `on-success-container`, `warning-*` 네 개                                                                                                             |
| 팔레트                  | `blue`, `neutral.650` 등 디스코드식 회색 | `blue` 삭제, `bear` · `status` 추가, `neutral`은 25–950 새 스케일                                                                                                          |
| 기본 테마               | 다크 (Storybook 기본)                    | 라이트                                                                                                                                                                     |
| 글꼴                    | Inter + Noto Sans KR                     | Pretendard + 16px 영문 라벨용 Silkscreen (`typography-pixel-label`)                                                                                                        |
| radius 토큰             | `--cowork-radius-4` … `-24` 아홉 단계    | `sm` 6 · `md` 10 · `lg` 16 · `xl` 24 · `full`(`rounded-cowork-*`). 컴포넌트는 radius 대신 2px 계단(`pixel-notch`)을 쓰고, radius 토큰은 앱 쪽 예외용으로만 남김            |
| 새 토큰                 |                                          | `notch`(픽셀 노치), `duration` · `easing`(모션)                                                                                                                            |
| 아이콘                  | 24 그리드 둥근 선                        | 16 그리드 픽셀, 같은 이름 · props. 새 아이콘 5개                                                                                                                           |
| `Badge` color           | `blue`                                   | `bear` (`blue`는 같은 색의 별칭으로 남겨 두고 다음 마이너에서 삭제)                                                                                                        |
| `Switch` 켜짐           | 초록                                     | 라벤더 (`secondary`)                                                                                                                                                       |
| `Button` · `IconButton` | 둥근 모서리, 글자 S15 · M17 · L17        | 픽셀 노치 모서리 + 채움 버튼 아래 키캡 띠(누르면 1px 내려감), 글자 S13 · M15 · L17, 새 `outline` 변형, `weak danger`는 바탕 없이 빨간 글자, 비활성은 모든 색에서 같은 회색 |
| 새 컴포넌트             |                                          | `StatusBear`, `BearIllustration`, `Counter`, `ProgressBlocks`, `EmptyState`의 `illustration`                                                                               |

## 버전 태그

앱은 `ref: v0.2.0`처럼 git 태그로 이 레포를 받습니다. `pubspec.lock`은 태그가 가리키던 커밋을 기록하므로, 같은 이름의 태그를 다른 커밋으로 옮기면 lock을 그대로 쓰는 쪽과 다시 만든 쪽이 서로 다른 값을 받습니다.

- 값을 바꿀 때는 기존 태그를 옮기지 않고 새 버전 태그(`v0.2.1`, `v0.3.0` 등)를 붙입니다.
- `v*` 태그는 Repository ruleset으로 갱신과 삭제를 막아 두었습니다.

## 배포

배포 버전의 기준은 git 태그입니다. 버전을 올리는 커밋이나 PR은 만들지 않습니다.

1. `develop` → `main` 릴리즈 PR을 머지합니다.
2. `main`의 머지 커밋에 다음 버전 태그를 붙여 푸시합니다. 값 · API가 크게 바뀌면 minor, 나머지는 patch를 올립니다.
   ```sh
   git checkout main && git pull origin main
   git tag -a v0.3.0 -m "v0.3.0"
   git push origin v0.3.0
   ```
3. `.github/workflows/publish.yml`이 태그 버전을 `packages/web/package.json`에 적용하고 `@team-cowork/design-system`을 npm에 배포합니다. Actions 탭에서 결과를 확인합니다.

- 태그가 `vX.Y.Z` 형식이 아니거나 `main`에 없는 커밋을 가리키면 배포하지 않습니다.
- 레포의 `package.json` · `pubspec.yaml` 버전은 손으로 올리지 않으므로 실제 배포 버전과 다를 수 있습니다. 실제 버전은 태그와 npm에서 확인합니다.
- 앱(Flutter)은 같은 태그를 `ref`로 받습니다.

### 처음 한 번: npm Trusted Publishing 설정

워크플로는 토큰 시크릿 없이 npm Trusted Publishing(OIDC)으로 배포합니다. 패키지가 npm에 한 번 올라간 뒤, `team-cowork` 조직의 권한이 있는 계정으로 설정합니다.

1. npmjs.com → `@team-cowork/design-system` → **Settings** → **Trusted Publisher**에서 **GitHub Actions**를 고릅니다.
2. Organization or user `team-cowork`, Repository `cowork-design-system`, Workflow filename `publish.yml`을 입력하고 저장합니다.

### 손으로 배포해야 할 때

CI를 쓸 수 없을 때만 `team-cowork` 조직의 Developer 이상 계정으로 직접 배포합니다. `prepublishOnly`가 빌드를 먼저 돌리고, `files`에 따라 `dist`만 올라갑니다.

```sh
cd packages/web
npm version 0.3.0 --no-git-tag-version   # 태그와 같은 버전, 커밋하지 않음
pnpm publish --access public --no-git-checks
git checkout package.json
```
