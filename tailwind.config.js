/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/index.html", "./src/assets/app.js"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      colors: {
        obsidian: "#0D0D0E",
        surface: "#161618",
        fox: {
          200: "#FFD9A8",
          300: "#FFBF47",
          400: "#FF8000",
          500: "#FF5E00",
          600: "#E03E00",
          700: "#C42A00",
        },
      },
    },
  },
};
