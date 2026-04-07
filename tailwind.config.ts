import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        merseyBlue: "#1e4bb5", // More sophisticated deeper blue
        merseyBlueGlow: "#3b82f6",
        starGold: "#d4af37", // Actual Metallic Gold
        deepInk: "#02040a", // Deeper, slightly blue-tinted black
        ink: "#ffffff",
        canvas: "#02040a",
        line: "rgba(255, 255, 255, 0.08)",
        accent: "#1e4bb5",
        accentSoft: "rgba(30, 75, 181, 0.1)",
        gold: "#d4af37",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      boxShadow: {
        card: "0 24px 80px rgba(20, 35, 54, 0.08)",
        soft: "0 12px 40px rgba(20, 35, 54, 0.08)",
      },
      backgroundImage: {
        veil:
          "radial-gradient(circle at top, rgba(32, 69, 111, 0.12), transparent 42%), radial-gradient(circle at 80% 10%, rgba(181, 141, 76, 0.18), transparent 18%), linear-gradient(180deg, rgba(255,255,255,0.96), rgba(245,242,235,0.96))",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
      },
      maxWidth: {
        content: "78rem",
      },
    },
  },
  plugins: [],
};

export default config;
