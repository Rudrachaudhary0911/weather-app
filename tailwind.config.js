/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: { 
      keyframes: {
        slidenIn :{
          '0%' : {
            transform: 'translateY (-20px)', opacity: '0'}, '100% ':{transform:'transalteY (0)',
              opacity: '1'
          },
          animation :{
            slidIn : 'slideIn 300ms ease-out'
          }
        }
      }
    },
  },
  plugins: [],
}

