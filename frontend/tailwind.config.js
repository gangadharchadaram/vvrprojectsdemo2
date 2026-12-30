/** @type {import('tailwindcss').Config} */

export default {
  darkMode: ["class"],

  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      /* ========================================
         BRAND COLORS
      ======================================== */

      colors: {
        industrial: {
          navy: "#101D30",
          orange: "#F58220",
          concrete: "#F4F2ED",
          grey: "#D6D3CE",
          dark: "#0A1422",
          white: "#FFFFFF",
        },

        /* Global Theme Colors */

        border: "#D6D3CE",
        input: "#D6D3CE",
        ring: "#F58220",

        background: "#F4F2ED",
        foreground: "#101D30",

        primary: {
          DEFAULT: "#101D30",
          foreground: "#FFFFFF",
        },

        secondary: {
          DEFAULT: "#64748B",
          foreground: "#101D30",
        },

        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },

        muted: {
          DEFAULT: "#EAE8E3",
          foreground: "#64748B",
        },

        accent: {
          DEFAULT: "#F58220",
          foreground: "#101D30",
        },

        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#101D30",
        },

        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#101D30",
        },
      },

      /* ========================================
         TYPOGRAPHY
      ======================================== */

      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
        technical: ["Space Grotesk", "sans-serif"],
      },

      /* ========================================
         BORDER RADIUS
      ======================================== */

      borderRadius: {
        industrial: "0px",
        sm: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
        "2xl": "16px",
      },

      /* ========================================
         CUSTOM SHADOWS
      ======================================== */

      boxShadow: {
        industrial: "0 12px 40px rgba(16, 29, 48, 0.08)",
        elevated: "0 20px 60px rgba(16, 29, 48, 0.12)",
        orange: "0 8px 24px rgba(245, 130, 32, 0.20)",
      },

      /* ========================================
         BACKGROUND PATTERNS
      ======================================== */

      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(16,29,48,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,29,48,0.06) 1px, transparent 1px)",

        "industrial-gradient":
          "linear-gradient(135deg, #101D30 0%, #0A1422 100%)",

        "orange-gradient":
          "linear-gradient(135deg, #F58220 0%, #D96B0C 100%)",

        "concrete-gradient":
          "linear-gradient(135deg, #FFFFFF 0%, #F4F2ED 100%)",
      },

      backgroundSize: {
        grid: "40px 40px",
        "grid-lg": "80px 80px",
      },

      /* ========================================
         CUSTOM ANIMATIONS
      ======================================== */

      keyframes: {
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        "fade-in": {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },

        "slide-left": {
          "0%": {
            opacity: "0",
            transform: "translateX(-30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },

        "float": {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-8px)",
          },
        },
      },

      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.6s ease-out both",
        "slide-left": "slide-left 0.6s ease-out both",
        float: "float 4s ease-in-out infinite",
      },
    },
  },

  plugins: [],
};