import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rtp: {
          black: "#0a0a0a",
          dark: "#111111",
          darker: "#0d0d0d",
          gray: "#1a1a1a",
          "gray-light": "#2a2a2a",
          red: "#c41e3a",
          "red-bright": "#e63946",
          "red-dark": "#8b1a2b",
          gold: "#d4a017",
          "gold-light": "#f0c040",
          "gold-dark": "#b8860b",
          cream: "#f5f0e8",
        },
      },
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-rtp":
          "linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 50%, #0a0a0a 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
