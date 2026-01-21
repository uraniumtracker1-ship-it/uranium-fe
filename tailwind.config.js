/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        lime1: "#57fec7",
        lime2: "#27ecab",
        black: "#19310B",
        black1: "black",
        // green: "#25a66a",
        green2: "#039a77",
        green: "#01b98e ",  
        // green2: "#20f9c6 ", // primary
        lightgray: "#292929",
        // lightgray: "#01b98e", // secondary
        date: "#282828b9",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
      },
      // Add screen reader only utility
      screens: {
        'sr': '0px', // Screen reader only
      }
    },
  },
  plugins: [
    // Add custom utilities for accessibility
    function({ addUtilities }) {
      const newUtilities = {
        '.sr-only': {
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: '0',
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: '0',
        },
        '.not-sr-only': {
          position: 'static',
          width: 'auto',
          height: 'auto',
          padding: '0',
          margin: '0',
          overflow: 'visible',
          clip: 'auto',
          whiteSpace: 'normal',
        },
        '.focus\\:not-sr-only:focus': {
          position: 'static',
          width: 'auto',
          height: 'auto',
          padding: '0',
          margin: '0',
          overflow: 'visible',
          clip: 'auto',
          whiteSpace: 'normal',
        },
        '.skip-link': {
          position: 'absolute',
          top: '-40px',
          left: '6px',
          background: '#01b98e',
          color: 'white',
          padding: '8px',
          'text-decoration': 'none',
          'z-index': '100',
          '&:focus': {
            top: '6px',
          }
        }
      }
      addUtilities(newUtilities)
    }
  ],
};
