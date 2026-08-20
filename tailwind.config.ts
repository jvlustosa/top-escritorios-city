import type { Config } from 'tailwindcss'

/**
 * Design tokens for top.escritorio.ai.
 *
 * The palette stays near-monochrome (a ranking product must read as neutral and
 * trustworthy) but gains a "chrome" gradient family for premium surfaces and two
 * reserved semantic hues: emerald = verified, amber = plus.
 */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#000000',
          900: '#050507',
          850: '#0a0a0d',
          800: '#101014',
          750: '#16161b',
          700: '#1c1c23',
          600: '#26262f',
        },
        line: {
          DEFAULT: '#1e1e26',
          soft: '#141419',
          strong: '#2e2e3a',
        },
        chrome: {
          bright: '#ffffff',
          mid: '#c9d2dd',
          deep: '#7d8794',
        },
        ice: '#a8c6ff',
        violet: '#9d8cff',
      },
      fontFamily: {
        sans: ['Söhne', '-apple-system', 'BlinkMacSystemFont', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '20px',
        '2xl': '28px',
      },
      boxShadow: {
        // Layered elevation: hairline + ambient + contact
        elevated:
          '0 0 0 1px rgba(255,255,255,0.05), 0 12px 32px -8px rgba(0,0,0,0.9), 0 2px 8px -2px rgba(0,0,0,0.7)',
        floating:
          '0 0 0 1px rgba(255,255,255,0.07), 0 24px 64px -16px rgba(0,0,0,0.95), 0 8px 20px -6px rgba(0,0,0,0.8)',
        'glow-ice': '0 0 24px -4px rgba(168,198,255,0.35)',
        'glow-emerald': '0 0 24px -4px rgba(52,211,153,0.28)',
        'inset-hairline': 'inset 0 1px 0 0 rgba(255,255,255,0.06)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-back': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      backgroundImage: {
        'chrome-text':
          'linear-gradient(100deg, #ffffff 0%, #c9d2dd 30%, #ffffff 50%, #8f9aa8 70%, #ffffff 100%)',
        'aurora':
          'radial-gradient(60% 60% at 20% 0%, rgba(168,198,255,0.14) 0%, transparent 60%), radial-gradient(50% 50% at 85% 15%, rgba(157,140,255,0.12) 0%, transparent 60%)',
        'hairline-b': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'aurora-drift': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '0.7' },
          '50%': { transform: 'translate3d(-4%, 3%, 0) scale(1.1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
        'rise-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 4s linear infinite',
        'gradient-pan': 'gradient-pan 6s ease infinite',
        'aurora-drift': 'aurora-drift 14s ease-in-out infinite',
        float: 'float 5s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2.4s ease-in-out infinite',
        'rise-in': 'rise-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        scan: 'scan 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
