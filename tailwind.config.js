/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--bg-primary))',
        'background-secondary': 'hsl(var(--bg-secondary))',
        'background-card': 'hsl(var(--bg-card))',
        gold: 'hsl(var(--gold))',
        'gold-light': 'hsl(var(--gold-light))',
        'gold-dark': 'hsl(var(--gold-dark))',
        red: {
          accent: 'hsl(var(--red-accent))',
          dark: 'hsl(var(--red-dark))',
        },
        green: {
          accent: 'hsl(var(--green-accent))',
          dark: 'hsl(var(--green-dark))',
        },
        blue: {
          accent: 'hsl(var(--blue-accent))',
          dark: 'hsl(var(--blue-dark))',
        },
        purple: {
          accent: 'hsl(var(--purple-accent))',
          dark: 'hsl(var(--purple-dark))',
        },
        text: {
          primary: 'hsl(var(--text-primary))',
          secondary: 'hsl(var(--text-secondary))',
          muted: 'hsl(var(--text-muted))',
        },
        border: 'hsl(var(--border))',
        ring: 'hsl(var(--ring))',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'dice-roll': {
          '0%': { transform: 'rotateX(0deg) rotateY(0deg) scale(0.5)', opacity: '0.5' },
          '25%': { transform: 'rotateX(180deg) rotateY(90deg) scale(1.1)' },
          '50%': { transform: 'rotateX(360deg) rotateY(180deg) scale(0.9)' },
          '75%': { transform: 'rotateX(540deg) rotateY(270deg) scale(1.05)' },
          '100%': { transform: 'rotateX(720deg) rotateY(360deg) scale(1)', opacity: '1' },
        },
        'dice-bounce': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 5px hsl(var(--gold) / 0.3), 0 0 20px hsl(var(--gold) / 0.1)' },
          '50%': { boxShadow: '0 0 15px hsl(var(--gold) / 0.6), 0 0 40px hsl(var(--gold) / 0.3)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-4px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(4px)' },
        },
        'damage-flash': {
          '0%, 100%': { backgroundColor: 'transparent' },
          '50%': { backgroundColor: 'hsl(var(--red-accent) / 0.3)' },
        },
        'heal-flash': {
          '0%, 100%': { backgroundColor: 'transparent' },
          '50%': { backgroundColor: 'hsl(var(--green-accent) / 0.3)' },
        },
      },
      animation: {
        'dice-roll': 'dice-roll 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'dice-bounce': 'dice-bounce 0.6s ease-in-out',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.4s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'shake': 'shake 0.5s ease-in-out',
        'damage': 'damage-flash 0.4s ease-out',
        'heal': 'heal-flash 0.4s ease-out',
      },
      boxShadow: {
        'gold': '0 0 15px hsl(var(--gold) / 0.3), 0 0 30px hsl(var(--gold) / 0.1)',
        'gold-lg': '0 0 20px hsl(var(--gold) / 0.4), 0 0 60px hsl(var(--gold) / 0.2)',
        'card': '0 4px 20px hsl(var(--bg-primary) / 0.5)',
        'card-hover': '0 8px 30px hsl(var(--bg-primary) / 0.7)',
      },
    },
  },
  plugins: [],
}
