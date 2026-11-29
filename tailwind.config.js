export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:   { DEFAULT: '#1a4a7a', dark: '#0f2d4a', light: '#2d6aa8', pale: '#e8f1fa' },
        blue:   { DEFAULT: '#2d7dd2', dark: '#1a5fa8', light: '#5b9fe8', pale: '#e8f4fd' },
        gold:   { DEFAULT: '#d4a017', dark: '#a67c10', light: '#f0c44a', pale: '#fdf6e3' },
        gray:   { light: '#f8f9fa', mid: '#e9ecef', dark: '#6c757d', text: '#4a4a4a' },
        white:  '#ffffff',
        ink:    '#1a1a1a',
      },
      fontFamily: {
        sans:    ['Lato', 'system-ui', 'sans-serif'],
        display: ['Raleway', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up':     'fadeUp 0.6s ease-out forwards',
        'fade-in':     'fadeIn 0.5s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
        'slide-left':  'slideLeft 0.6s ease-out forwards',
        'float':       'float 6s ease-in-out infinite',
        'pulse-soft':  'pulseSoft 2s ease-in-out infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:     { from:{ opacity:'0', transform:'translateY(30px)' }, to:{ opacity:'1', transform:'translateY(0)' } },
        fadeIn:     { from:{ opacity:'0' }, to:{ opacity:'1' } },
        slideRight: { from:{ opacity:'0', transform:'translateX(-30px)' }, to:{ opacity:'1', transform:'translateX(0)' } },
        slideLeft:  { from:{ opacity:'0', transform:'translateX(30px)' }, to:{ opacity:'1', transform:'translateX(0)' } },
        float:      { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-15px)' } },
        pulseSoft:  { '0%,100%':{ opacity:'1' }, '50%':{ opacity:'0.6' } },
        bounceSoft: { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-8px)' } },
      },
      boxShadow: {
        'card':   '0 2px 20px rgba(0,0,0,0.07)',
        'card-lg':'0 8px 40px rgba(0,0,0,0.12)',
        'blue':   '0 4px 20px rgba(45,125,210,0.2)',
        'blue-lg':'0 8px 40px rgba(45,125,210,0.3)',
        'gold':   '0 4px 20px rgba(212,160,23,0.25)',
      },
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem', '4xl': '2rem' },
    },
  },
  plugins: [],
}
