/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        access: {
          deep: '#01003A',   // Deep Blue — dominant
          ateneo: '#002F6C', // Ateneo Blue — heritage
          gold: '#F5C344',   // Gold — accent (use sparingly)
          blue: '#3A6CF4',   // Cloud Horizon gradient (start)
          sky: '#AFCBF6',    // Cloud Horizon gradient (end)
          cyan: '#1FA0FF',   // Brighter cyan wordmark (start)
          cyanlite: '#B6E6FF', // Brighter cyan wordmark (end)
        },
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        body: ['"Open Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
