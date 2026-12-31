import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#050505',
          900: '#090909',
          850: '#0F0F10',
          800: '#161618',
          700: '#242427',
        },
        ivory: {
          DEFAULT: '#F5F5F3',
          muted: '#A8A8A2',
          dim: '#6E6E6A',
        },
        crimson: {
          DEFAULT: '#E11D2E',
          bright: '#F42A3B',
          deep: '#9F111E',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'Impact', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        editorial: '0.18em',
      },
    },
  },
  plugins: [],
} satisfies Config;
