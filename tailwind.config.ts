import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        velora: {
          ivory: "#F5F0E7",
          beige: "#E8DDCB",
          terracotta: "#C66A3D",
          terracottaHover: "#B25C31",
          terracottaLight: "#F8ECE4",
          charcoal: "#24221F",
          charcoalLight: "#383531",
          taupe: "#B9A995",
          taupeLight: "#E2D8CC",
          white: "#FFFFFF",
          muted: "#78726A",
        },
        agency: {
          dark: "#24221F",
          darker: "#1A1816",
          card: "#FFFFFF",
          orange: "#C66A3D",
          orangeHover: "#B25C31",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "Inter", "-apple-system", "sans-serif"],
        editorial: ["'Cormorant Garamond'", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(36, 34, 31, 0.06)",
        float: "0 20px 45px -15px rgba(36, 34, 31, 0.08)",
        elevated: "0 25px 60px -15px rgba(36, 34, 31, 0.12)",
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-reverse": "floatReverse 9s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(1deg)" },
        },
        floatReverse: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(10px) rotate(-1deg)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
