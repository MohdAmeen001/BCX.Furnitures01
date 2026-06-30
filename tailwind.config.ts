import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        linen: "#FAF8F4",
        ink: "#1F1F1F",
        accent: "#8B5E3C",
        gold: "#D4AF37",
        mist: "#EFE8DD"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(31,31,31,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
