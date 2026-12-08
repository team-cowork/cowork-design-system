import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  framework: '@storybook/react-vite',
  addons: ['@storybook/addon-docs', '@storybook/addon-mcp'],
  features: {
    // MCP·외부 도구용 컴포넌트 매니페스트(/manifests/components.json) 생성
    componentsManifest: true,
    // TS LanguageService로 props 추출 (tailwind-variants VariantProps까지 해석)
    experimentalReactComponentMeta: true,
  },
  viteFinal: async (viteConfig) => ({
    ...viteConfig,
    plugins: [...(viteConfig.plugins ?? []), tailwindcss()],
  }),
};

export default config;
