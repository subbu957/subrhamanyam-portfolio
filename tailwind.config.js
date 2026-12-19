/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#050507',
          card: '#0D090A',
          surface: '#160E10',
          border: 'rgba(255, 255, 255, 0.1)',
        },
        violet: {
          DEFAULT: '#EF4444',
          dim: '#DC2626',
          glow: '#B91C1C',
          light: '#FECACA',
        },
        azure: {
          DEFAULT: '#F87171',
          dim: '#991B1B',
          cyan: '#FB7185',
        },
        bloom: '#FEE2E2',
        emerald: {
          DEFAULT: '#10B981',
          light: '#34D399',
        },
      },
      fontFamily: {
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out infinite 2s',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.75', transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        glow: '0 0 50px -10px rgba(220, 38, 38, 0.4)',
        'glow-cyan': '0 0 50px -10px rgba(153, 27, 27, 0.4)',
        'glow-card': '0 10px 40px -15px rgba(0, 0, 0, 0.8), 0 0 24px -5px rgba(220, 38, 38, 0.22)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
