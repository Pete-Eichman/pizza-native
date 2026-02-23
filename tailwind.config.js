/** @type {import('tailwindcss').Config} */
module.exports = {
  // NativeWind uses this to scan for className usage
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // PizzaPostr brand colors (matching the Next.js app's stone/amber palette)
        pizza: {
          crust: '#D4A574',
          sauce: '#C23B22',
          cheese: '#F5DEB3',
        },
      },
    },
  },
  plugins: [],
};
