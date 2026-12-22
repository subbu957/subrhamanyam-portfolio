/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101C32',
          deep: '#0B1323',
          soft: '#172642',
          muted: '#1F3152',
        },
        cream: {
          DEFAULT: '#F5F1E8',
          soft: '#FAF7F2',
          dark: '#E7E0D2',
        },
        accent: {
          DEFAULT: '#F26A35',
          hover: '#DA5624',
          soft: 'rgba(242, 106, 53, 0.12)',
        },
        steel: {
          DEFAULT: '#A6A9AE',
          dark: '#5C616B',
          light: '#D1D3D6',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        label: '0.18em',
      },
      boxShadow: {
        editorial: '0 24px 60px -24px rgba(16, 28, 50, 0.28)',
        'editorial-dark': '0 24px 60px -20px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
