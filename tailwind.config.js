/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '0px',
      'sm': '480px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1440px',
    },
    extend: {
      colors: {
        /* Canonical Pixel-Measured Mivo Liquid Glass Tokens */
        canvas: { light: '#F8FAFC', dark: '#070B12' },
        card: { light: '#FFFFFF', dark: '#27272A' },
        obsidian: { light: '#27272A', dark: '#0B0F17' },
        rose: {
          50: '#FBE8E1',
          100: '#F8DAD6',
          200: '#FBC6CA',
          300: '#FBB9C5',
          400: '#F67868',
          500: '#F43F5E',
          600: '#D95756',
        },
        blush: {
          peach: '#FDE6DA',
          lavender: '#D5B8EA',
          ethereal: '#FBE3FC',
          orchid: '#EBD5D8',
        },
        accent: {
          lime: '#D4F933',
          cta: '#0B0F17',
        },
        status: {
          danger: '#F43F5E',
          warning: '#F59E0B',
          success: '#10B981',
          info: '#3B82F6',
          ai: '#06B6D4',
        },
        /* Backward-compatible semantic aliases */
        navy: {
          900: '#0B0F17',
          700: '#0F172A',
          100: '#F8DAD6',
        },
        teal: {
          500: '#06B6D4',
          50: '#E0F2FE',
        },
        blue: {
          600: '#3B82F6',
        },
        'bg-light': '#F8FAFC',
        surface: '#FFFFFF',
        border: 'rgba(15, 23, 42, 0.08)',
        'text-muted': '#475569',
        command: {
          bg: '#070B12',
          surface: '#27272A',
          border: 'rgba(255, 255, 255, 0.14)',
          text: '#F8FAFC',
          muted: '#94A3B8',
        }
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'Noto Sans Telugu', 'Noto Sans Devanagari', 'sans-serif'],
        sans: ['Inter', 'Noto Sans Telugu', 'Noto Sans Devanagari', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        display: ['32px', { lineHeight: '38px', fontWeight: '700', letterSpacing: '-0.02em' }],
        h1: ['28px', { lineHeight: '34px', fontWeight: '700', letterSpacing: '-0.02em' }],
        h2: ['24px', { lineHeight: '30px', fontWeight: '700', letterSpacing: '-0.02em' }],
        h3: ['18px', { lineHeight: '24px', fontWeight: '700', letterSpacing: '-0.01em' }],
        body: ['14px', { lineHeight: '21px', fontWeight: '400' }],
        small: ['12px', { lineHeight: '18px', fontWeight: '500' }],
        micro: ['11px', { lineHeight: '14px', fontWeight: '700', letterSpacing: '0.04em' }],
      },
      borderRadius: {
        chip: '9999px',
        btn: '9999px',
        input: '16px',
        card: '24px',
        hero: '28px',
        sheet: '32px',
      },
      boxShadow: {
        e1: '0 4px 16px -4px rgba(15, 23, 42, 0.06)',
        e2: '0 12px 28px -6px rgba(244, 63, 94, 0.14)',
        e3: '0 24px 56px -12px rgba(15, 23, 42, 0.22)',
      },
    },
  },
  plugins: [],
}
