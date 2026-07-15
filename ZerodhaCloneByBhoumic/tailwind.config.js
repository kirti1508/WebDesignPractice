/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],

  presets: [require("nativewind/preset")],

  // theme: {
  //   extend: {},
  // },

  plugins: [],

  theme: {
    extend: {
      fontFamily: {
        display: [
          "Open Sans",
        ],
        rounded: [
          "SF Pro Rounded",
          "sans-serif",
        ],
        mono: ["ui-monospace"],
        serif: ["Georgia"],
      },

      colors: {},
    },
  },
};