import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        brand: {
          orange: "#FF6B00",
          "orange-soft": "#FF8A3D",
          "orange-deep": "#E65A00",
          "orange-tint": "#FFE4CC",
          charcoal: "#171C24",
          "charcoal-warm": "#14120E",
          success: "#2E7D32",
          bg: "#FCF7F1",
          cream: "#FFFCF7",
          sand: "#F4EBE0",
          dark: "#0D1117",
        },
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
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        glass:
          "0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.08)",
        "glow-orange":
          "0 0 40px rgba(255,107,0,0.45), 0 0 80px rgba(255,107,0,0.25)",
        "glow-orange-soft":
          "0 0 24px rgba(255,107,0,0.25), 0 0 60px rgba(255,107,0,0.12)",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
        "wifi-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "node-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "line-draw": {
          "0%": { strokeDashoffset: "200" },
          "100%": { strokeDashoffset: "0" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 4s ease-in-out infinite",
        "wifi-bounce": "wifi-bounce 3s ease-in-out infinite",
        "node-float": "node-float 5s ease-in-out infinite",
        "line-draw": "line-draw 2s ease-out forwards",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      backgroundImage: {
        "gradient-orange":
          "linear-gradient(135deg, #FF6B00 0%, #FF8A3D 50%, #FFB066 100%)",
        "gradient-dark":
          "radial-gradient(ellipse at top, rgba(255,107,0,0.18) 0%, rgba(13,17,23,1) 65%)",
        "gradient-light":
          "radial-gradient(ellipse at top, rgba(255,107,0,0.22) 0%, rgba(252,247,241,1) 65%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;