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
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        midnight: "#121212",
        "dark-charcoal": "#3D3D3D",
        "frost-white": "#FAFAFA",
        "light-frost": "#F0F0F0",
        "frost-blue": "#C7DEF4",
        "frost-blue-80": "#C7DEF480",
        "rose-water": "#FFE8E8",
        "misty-gray": "#F5F5F5",
        "graphite-gray": "#565555",
        "dark-graphite-gray": "#565656",
        "slate-gray-600": "#5E5E5E",
        "slate-gray-700": "#5F5F5F",
        "slate-gray-800": "#414141",
        "custom-gray-500": "#667085",
        "custom-gray-600": "#475467",
        "custom-gray-700": "#344054",
        "custom-gray-800": "#6C6C6C",
        "charcoal-gray": "#3C3C3C",
        "dim-gray": "#7A7A7A",
        "rich-black": "#050708",
        "soft-sky-blue": "#D6EAF8",
        "pastel-lime": "#E4F2C6",
        "verdant-green": "#4C8216",
        "gentle-breeze": "#E5F2FF",
        "primary-red": "#FF4B4B",
        "peach-sorbet": "#FFE0B1",
        "golden-tangerine": "#EB9B23",
        "custom-blue": "#2A6E8B",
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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      screens: {
        "xl-2xl": "1435px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
