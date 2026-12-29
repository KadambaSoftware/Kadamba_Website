/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: {
        xs: '475px',
      },
      colors: {
        kadamba: {
          primary: '#57952D',
          secondary: '#A6D957',
          accent: '#79B83B',
          bg: '#FFFFFF',
          surface: '#F8FAFC',
          sage: '#F4F8F1',
          dark: '#263238',
          muted: '#64748B',
          border: '#E5E7EB',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 2px 14px -2px rgba(38, 50, 56, 0.05)',
        elevated: '0 10px 28px -6px rgba(38, 50, 56, 0.08)',
        greenGlow: '0 6px 20px -4px rgba(87, 149, 45, 0.22)',
      },
      borderRadius: {
        card: '0.75rem',
        btn: '0.5rem',
      },
    },
  },
  plugins: [],
};
