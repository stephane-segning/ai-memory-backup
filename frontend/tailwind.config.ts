/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#08090a',
        surface: {
          dark: '#141516',
          deep: '#1c1c1f',
        },
        border: {
          graphite: '#34343a',
          carbon: '#23252a',
          ash: '#2d2e31',
        },
        text: {
          primary: '#f7f8f8',
          secondary: '#d0d6e0',
          muted: '#8a8f98',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'Berkeley Mono', 'monospace'],
      },
      borderRadius: {
        card: '8px',
        pill: '9999px',
      },
    },
  },
  plugins: [],
};
