export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: { extend: {
    colors: {
      navy: { 950: '#0B1020', 900: '#111833', 800: '#182248', 700: '#232F5E' },
      indigo: { DEFAULT: '#6366F1', light: '#818CF8' },
      violet: { DEFAULT: '#8B5CF6' },
      mist: '#F4F6FB', line: '#E4E8F3', muted: '#64748B',
    },
    fontFamily: { display: ['"Space Grotesk"', 'sans-serif'], sans: ['"Inter"', 'system-ui', 'sans-serif'] },
  } },
}
