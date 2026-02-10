/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep Dark Backgrounds
        dark: "#0a0a0a",
        surface: "#121212",
        // Neon Accent (Electric Cyan)
        accent: "#00f2ff",
        // Muted text for that premium look
        muted: "#a1a1aa",
      },
      fontFamily: {
        // Futuristic feel sathi
        heading: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00f2ff, 0 0 10px #00f2ff' },
          '100%': { boxShadow: '0 0 20px #00f2ff, 0 0 40px #00f2ff' },
        }
      }
    },
  },
  plugins: [],
}