import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F5F6FA",
        surface: "#FFFFFF",
        ink: "#14161F",
        muted: "#5B5E6B",
        line: "#E4E5EE",
        coral: "#FF4D6D",
        indigo: "#3D5AFE",
        amber: "#FFC300",
        mint: "#00C9A7",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        tag: "3px 3px 0 0 rgba(20,22,31,1)",
        card: "6px 6px 0 0 rgba(20,22,31,1)",
      },
    },
  },
  plugins: [],
};
export default config;
