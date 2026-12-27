/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class", 
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        reviews: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        reviews: "reviews 40s linear infinite",
      },
    },
  },
  plugins: [],
}
