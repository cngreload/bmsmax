import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "var(--font-vazirmatn)", "var(--font-vazir)", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"], // Added
      },
      colors: {
        // Brain.fm specific colors
        brain: {
          primary: "#4A25AA",     // Deep Purple
          accent: "#00C2FF",      // Bright Blue
          dark: "#0A0B1E",        // Dark Background
          light: "#FFFFFF",
          muted: "#8B8D98",
          gray: {
            100: "#F3F4F6",
            200: "#E5E7EB",
            300: "#D1D5DB",
            400: "#9CA3AF",
            500: "#6B7280",
            600: "#4B5563",
            700: "#374151",
            800: "#1F2937",
            900: "#111827",
          }
        },
        // New BFM colors
        bfm: {
          bg: "#0D0C11",          // Exact dark background
          text: "#D4D2EA",        // Text color
          primary: "#00C2FF",
          purple: "#932366",
          card: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.1)",
        },
        // Industrial theme colors (added)
        industrial: {
          bg: "#030712",          // Darker, colder black
          surface: "#111827",
          cyan: "#06b6d4",        // Primary Tech
          amber: "#f59e0b",       // Secondary Alert/Energy
          text: "#e2e8f0",
          muted: "#64748b",
        },
        // Original theme colors (kept for compatibility)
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
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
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
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backgroundImage: {
        'brain-gradient': 'linear-gradient(135deg, #4A25AA 0%, #00C2FF 100%)',
        'brain-gradient-horizontal': 'linear-gradient(90deg, #4A25AA 0%, #00C2FF 100%)',
        'brain-gradient-vertical': 'linear-gradient(180deg, #4A25AA 0%, #00C2FF 100%)',
        'gradient-glow': 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 100%)',
        'grid-pattern': 'linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)', // Added
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))', // Added
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'spin-slow': 'spin 20s linear infinite',
        'scroll': 'scroll 40s linear infinite',
        'fade-up': 'fade-up 1s ease-out forwards',
        'scanline': 'scanline 8s linear infinite', // Added
        'float': 'float 6s ease-in-out infinite', // Added
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(calc(-50%))' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scanline: { // Added
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        float: { // Added
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
      boxShadow: {
        'brain': '0 4px 20px rgba(74, 37, 170, 0.3)',
        'brain-lg': '0 10px 40px rgba(74, 37, 170, 0.4)',
        'brain-xl': '0 20px 60px rgba(74, 37, 170, 0.5)',
      },
    },
  },
  plugins: [],
};

export default config;