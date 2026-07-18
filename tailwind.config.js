/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: "#EFE3C8",
          light: "#F7F0DD",
          dark: "#E4D4AC",
        },

        ink: {
          DEFAULT: "#2C2118",
          light: "#4A3A28",
        },

        forest: {
          DEFAULT: "#1F3A2E",
          light: "#2E5442",
          dark: "#14261D",
        },

        amber: {
          DEFAULT: "#C98A3B",
          light: "#E0A85C",
          dark: "#9C6A28",
        },

        candle: "#8B3A2A",
        gold: "#D4AF6A",
      },

      fontFamily: {
        display: [
          "Cormorant Garamond",
          "serif",
        ],

        body: [
          "Lora",
          "serif",
        ],

        caption: [
          "EB Garamond",
          "serif",
        ],
      },

      boxShadow: {
        candle:
          "0 0 40px rgba(212,175,106,0.35)",

        page:
          "0 8px 30px rgba(44,33,24,0.25)",
      },

      animation: {
        glow:
          "glow 3s ease-in-out infinite",
      },

      keyframes: {
        glow: {
          "0%,100%": {
            opacity: 0.5,
          },

          "50%": {
            opacity: 1,
          },
        },
      },
    },
  },

  plugins: [],
};