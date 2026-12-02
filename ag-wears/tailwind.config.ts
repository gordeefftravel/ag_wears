import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { bg: "#f4f3f0", ink: "#0c0c0c", mute: "#7a7a76", line: "#d9d8d4", card: "#e9e8e4" },
    fontFamily: { sans: ["var(--font-body)", "Helvetica", "Arial", "sans-serif"], display: ["var(--font-display)", "Helvetica", "Arial", "sans-serif"] } } },
  plugins: [],
} satisfies Config;
