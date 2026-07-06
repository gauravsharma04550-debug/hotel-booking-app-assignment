/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#16233F",
          light: "#243456",
          dark: "#0E1830",
        },
        page: "#EEF1F6",
        brass: {
          DEFAULT: "#C9982E",
          light: "#E0B65C",
          dark: "#9C7621",
        },
        brick: {
          DEFAULT: "#B5433A",
          light: "#CC6459",
        },
        teal: {
          DEFAULT: "#2F6F68",
          light: "#3F8F86",
        },
        slate: {
          muted: "#5B6B85",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
