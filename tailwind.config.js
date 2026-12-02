/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF385C',
          hover: '#E31C5F',
          light: '#FFF0F3',
        },
        navy: {
          DEFAULT: '#222222',
          light: '#333333',
        },
        canvas: '#FFFFFF',
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#F7F7F7',
        },
        ink: {
          DEFAULT: '#222222',
          secondary: '#717171',
          muted: '#8C8C8C',
        },
        line: {
          DEFAULT: '#EBEBEB',
          strong: '#DDDDDD',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '16px',
        'card-lg': '24px',
        control: '12px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)',
        elevated: '0 6px 20px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.04)',
        pill: '0 3px 10px rgba(0, 0, 0, 0.1)',
        nav: '0 -1px 0 rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};
