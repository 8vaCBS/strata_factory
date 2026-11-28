module.exports = {
  content: ['./*.html', './casos/*.html', './servicios/*.html', './guias/*.html', './herramientas/*.html', './scripts/**/*.mjs', './assets/app.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif']
      },
      colors: {
        ink: '#0F1B3D',
        ink2: '#17275A',
        brand: { DEFAULT: '#cc0000', dark: '#a80000' },
        mist: '#EEF1F6',
        slate2: '#4F5B78',
        wa: { DEFAULT: '#0E7A40', dark: '#0b6234' }
      }
    }
  }
};
