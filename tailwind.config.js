/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Syne'", "sans-serif"],
        mono: ["'Space Mono'", "monospace"],
        serif: ["'Noto Serif JP'", "serif"],
      },
      colors: {
        ink: "#0a0a0f",
        paper: "#f0ede8",
        accent: "#e8433a",
        accent2: "#f5a623",
        surface: "#14131a",
        surface2: "#1e1c26",
        muted: "#4a4854",
        manga: {
          red: "#e8433a",
          green: "#3aad6e",
          amber: "#f5a623",
        },
      },
    },
  },
  plugins: [],
};
