module.exports = {
  content: ['./*.html', './casos/*.html', './servicios/*.html', './guias/*.html', './herramientas/*.html', './scripts/**/*.mjs', './assets/app.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif']
      },
      colors: {
        ink: '#0B0B0F',
        ink2: '#17171E',
        brand: { DEFAULT: '#D8300F', dark: '#B3240A' },
        signal: '#FF4A24',
        sun: '#FFD23F',
        mist: '#F2F2F4',
        slate2: '#5A5A66',
        wa: { DEFAULT: '#0E8A43', dark: '#0B6F36' },
        slate: { 50: '#F7F7F9', 100: '#F2F2F4', 200: '#E3E3E8', 300: '#C9C9D1', 400: '#9A9AA6', 500: '#6E6E7A', 600: '#55555F', 700: '#3A3A44', 800: '#23232B', 900: '#17171E' }
      }
    }
  }
};
