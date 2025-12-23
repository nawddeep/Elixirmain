/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Institute - Quantum Blue Theme
        quantum: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#00d4ff', // Electric Cyan
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0a192f', // Deep Navy Base
        },
        institute: {
          navy: '#0a192f',
          cyan: '#00d4ff',
          gray: '#8892b0',
          'cyan-glow': 'rgba(0, 212, 255, 0.3)',
          'navy-light': '#112240',
          'navy-lighter': '#1a365d',
        },
        // School - Emerald Garden Theme
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#50c878', // Sage Accent
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#0f2e22', // Forest Green Base
        },
        school: {
          forest: '#0f2e22',
          sage: '#50c878',
          gold: '#ffd700',
          'sage-light': '#6ee7b7',
          'forest-light': '#1a4d35',
          'gold-light': '#fff3cd',
        },
        // Shared colors
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        'xs': ['14px', { lineHeight: '20px' }],
        'sm': ['16px', { lineHeight: '24px' }],
        'base': ['18px', { lineHeight: '28px' }],
        'lg': ['20px', { lineHeight: '30px' }],
        'xl': ['24px', { lineHeight: '32px' }],
        '2xl': ['30px', { lineHeight: '38px' }],
        '3xl': ['36px', { lineHeight: '44px' }],
        '4xl': ['48px', { lineHeight: '56px' }],
        '5xl': ['60px', { lineHeight: '68px' }],
        '6xl': ['72px', { lineHeight: '80px' }],
        '7xl': ['96px', { lineHeight: '104px' }],
        '8xl': ['128px', { lineHeight: '136px' }],
        '9xl': ['160px', { lineHeight: '168px' }],
      },
      spacing: {
        'xs': '8px',
        'sm': '12px',
        'md': '20px',
        'lg': '40px',
        'xl': '80px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '20px',
        'full': '50px',
      },
      boxShadow: {
        'sm': '0 2px 8px rgba(0,0,0,0.1)',
        'md': '0 4px 16px rgba(0,0,0,0.2)',
        'lg': '0 8px 32px rgba(0,0,0,0.3)',
        'xl': '0 16px 48px rgba(0,0,0,0.4)',
        'glow-cyan': '0 0 20px rgba(0, 212, 255, 0.3)',
        'glow-sage': '0 0 20px rgba(80, 200, 120, 0.3)',
        'glow-gold': '0 0 20px rgba(255, 215, 0, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'ripple': 'ripple 0.6s linear',
        'expand': 'expand 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        'counter': 'counter 2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 212, 255, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 212, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.6)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        expand: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        counter: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}