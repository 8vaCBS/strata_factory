// Paleta basada en el logo: azul marino #02122D + cuadrado rojo #F50E13.
// Neutros con tinte azul claro (alivio, sin fríos duros). El verde de WhatsApp es el ÚNICO color saturado de acción.
module.exports = {
  content: ['./index.html', './casos/*.html', './servicios/*.html', './guias/*.html', './privacidad.html', './assets/app.js'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'] },
      colors: {
        brand: { DEFAULT: '#27508F', dark: '#02122D' }, // azul de acento (derivado del marino del logo) / marino del logo
        wa: { DEFAULT: '#0E7A40', dark: '#0B6234' },    // verde WhatsApp: botones de contacto
        logo: '#F50E13',                                // rojo del logo: solo detalles mínimos
        tint: { DEFAULT: '#EAF1FB', line: '#D5E2F5' },  // fondo suave para destacados
        gray: {
          50: '#F8FAFD', 100: '#F1F5FA', 200: '#E1E8F2', 300: '#C9D4E4', 400: '#8E9BB2',
          500: '#5A6985', 600: '#475673', 700: '#34435F', 800: '#1D2B47', 900: '#02122D'
        }
      }
    }
  }
};
