/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Milk & White palette — ZERO blue ──────────────────
        milk:  {
          DEFAULT: '#fafaf8',
          warm:    '#f5f4f0',
          dark:    '#eeede8',
          border:  '#e8e6e0',
        },
        // ── Charcoal — replaces all navy/blue ─────────────────
        charcoal: {
          DEFAULT: '#2c2c2c',
          light:   '#4a4a4a',
          mid:     '#6b6b6b',
          pale:    '#f5f4f2',
        },
        // ── Gold — the ONLY accent colour ─────────────────────
        gold: {
          DEFAULT: '#c9a84c',
          dark:    '#a07830',
          light:   '#e8c96a',
          pale:    '#fdf8ec',
          mid:     '#d4a017',
        },
        // ── Warm greys ────────────────────────────────────────
        warm: {
          50:  '#fafaf8',
          100: '#f5f4f0',
          200: '#eeede8',
          300: '#e0ddd5',
          400: '#c8c4b8',
          500: '#a09890',
          600: '#706860',
          700: '#504840',
          800: '#302820',
          900: '#1a1208',
        },
        // ── Keep white/ink for base ────────────────────────────
        white: '#ffffff',
        ink:   '#1a1a1a',
        mist:  '#f9f9f7',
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
      },
      keyframes: {
        fadeUp:     { from:{ opacity:'0', transform:'translateY(30px)' }, to:{ opacity:'1', transform:'translateY(0)' } },
        fadeIn:     { from:{ opacity:'0' }, to:{ opacity:'1' } },
        slideRight: { from:{ opacity:'0', transform:'translateX(-30px)' }, to:{ opacity:'1', transform:'translateX(0)' } },
        slideLeft:  { from:{ opacity:'0', transform:'translateX(30px)' }, to:{ opacity:'1', transform:'translateX(0)' } },
        float:      { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-15px)' } },
        pulseSoft:  { '0%,100%':{ opacity:'1' }, '50%':{ opacity:'0.6' } },
      },
      boxShadow: {
        'card':     '0 2px 20px rgba(0,0,0,0.06)',
        'card-lg':  '0 8px 40px rgba(0,0,0,0.10)',
        'gold':     '0 4px 20px rgba(201,168,76,0.25)',
        'gold-lg':  '0 8px 40px rgba(201,168,76,0.35)',
        'warm':     '0 4px 20px rgba(0,0,0,0.08)',
        'warm-lg':  '0 12px 48px rgba(0,0,0,0.14)',
      },
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem', '4xl': '2rem' },
    },
  },
  plugins: [],
}
