/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,mdx}',
    './components/**/*.{js,jsx,mdx}',
    './lib/**/*.{js,jsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        tribune: {
          red: 'var(--accent)',
          redDark: 'var(--accent-dark)',
          ink: '#111111',
          muted: '#555555',
          border: '#E5E5E5',
          paper: '#FFFFFF',
          surface: '#F7F7F7',
          charcoal: '#1F1F1F',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          dark: 'var(--accent-dark)',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        newspaper: '1280px',
      },
    },
  },
  plugins: [],
};
