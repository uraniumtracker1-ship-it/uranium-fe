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
        green2: "#1c7d50",
        green: "#01b98e ",  
        // green2: "#20f9c6 ", // primary
        lightgray: "#292929",
        // lightgray: "#01b98e", // secondary
        date: "#282828b9",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
      },
    },
  },
  plugins: [],
};
