/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        glory: {
          blue:  '#1e3a5f',
          navy:  '#162d4a',   // hover/dark variant
          gold:  '#f5a623',
          light: '#f0f4f8',
          muted: '#6b7280'    // consistent body text gray
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      },
      boxShadow: {
        card:    '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-hover': '0 4px 12px 0 rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.04)'
      },
      borderRadius: {
        card: '0.75rem'   // 12px — canonical card radius
      }
    }
  },
  plugins: []
}
