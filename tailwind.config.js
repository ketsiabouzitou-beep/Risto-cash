/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'green-dark': '#1A7A2E',
        'green-mid': '#2EAA3F',
        'green-light': '#4DC45F',
        'yellow': '#F5A623',
        'yellow-light': '#FFD04B',
        'bg-light': '#F9FBF7',
        'text-dark': '#1A2E1C',
        'text-muted': '#6B8C6E',
        'surface': '#FFFFFF',
        'surface2': '#EEF5EF',
        'border': '#D4E8D6',
        'red-soft': '#C24A3D'
      },
      fontFamily: {
        'hammersmith': ['HammersmithOne_400Regular'],
        'dm-sans': ['DMSans_400Regular', 'DMSans_500Medium', 'DMSans_700Bold'],
        'dm-mono': ['DMMono_400Regular', 'DMMono_500Medium']
      }
    }
  },
  plugins: []
}
