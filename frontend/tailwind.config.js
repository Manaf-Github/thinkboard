import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  // CRITICAL: This tells Tailwind exactly which files to scan for classes like 'text-red-500'
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui,],
  daisyui:{
    themes:["forest"],
  },
};