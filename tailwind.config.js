/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          900: 'var(--color-dark-900)',
          800: 'var(--color-dark-800)',
          700: 'var(--color-dark-700)',
          600: 'var(--color-dark-600)',
          500: 'var(--color-dark-500)',
          400: 'var(--color-dark-400)',
        },
        neon: {
          cyan: 'var(--color-neon-cyan)',
          purple: 'var(--color-neon-purple)',
          pink: 'var(--color-neon-pink)',
          blue: 'var(--color-neon-blue)',
        },
        glass: {
          DEFAULT: 'var(--color-glass)',
          border: 'var(--color-glass-border)',
          hover: 'var(--color-glass-hover)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
