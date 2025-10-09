/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/(index)/.tsx",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Legacy colors (keeping for backward compatibility)
        primary: "#030014",
        secondary: "#151312",
        light: {
          100: "#D6C7FF",
          200: "#A8B5DB",
          300: "#9CA4AB",
        },
        dark: {
          100: "#221F3D",
          200: "#0F0D23",
        },
        accent: "#AB8BFF",

        // Enhanced Primary Green Palette
        "app-primary": {
          50: "#E8F5E9", // Lightest - for backgrounds
          100: "#C8E6C9", // Very light - for hover states
          200: "#A5D6A7", // Light - for disabled states
          300: "#81C784", // Light-medium
          400: "#66BB6A", // Medium-light
          DEFAULT: "#4CAF50", // Main primary color
          500: "#4CAF50", // Same as default (explicit)
          600: "#43A047", // Medium-dark - for hover
          700: "#388E3C", // Dark - for active states
          800: "#2E7D32", // Darker
          900: "#1B5E20", // Darkest - for text on light bg
        },

        // Enhanced Danger/Error Palette
        "app-danger": {
          50: "#FFEBEE",
          100: "#FFCDD2",
          200: "#EF9A9A",
          300: "#E57373",
          400: "#EF5350",
          DEFAULT: "#FF5722",
          500: "#FF5722",
          600: "#F4511E",
          700: "#E64A19",
          800: "#D84315",
          900: "#BF360C",
        },

        // Enhanced Accent/Info Palette
        "app-accent": {
          50: "#E3F2FD",
          100: "#BBDEFB",
          200: "#90CAF9",
          300: "#64B5F6",
          400: "#42A5F5",
          DEFAULT: "#2196F3",
          500: "#2196F3",
          600: "#1E88E5",
          700: "#1976D2",
          800: "#1565C0",
          900: "#0D47A1",
        },

        // Warning Palette (new addition)
        "app-warning": {
          50: "#FFF8E1",
          100: "#FFECB3",
          200: "#FFE082",
          300: "#FFD54F",
          400: "#FFCA28",
          DEFAULT: "#FFC107",
          500: "#FFC107",
          600: "#FFB300",
          700: "#FFA000",
          800: "#FF8F00",
          900: "#FF6F00",
        },

        // Success Palette (alternative to primary for success states)
        "app-success": {
          50: "#E8F5E9",
          100: "#C8E6C9",
          200: "#A5D6A7",
          300: "#81C784",
          400: "#66BB6A",
          DEFAULT: "#4CAF50",
          500: "#4CAF50",
          600: "#43A047",
          700: "#388E3C",
          800: "#2E7D32",
          900: "#1B5E20",
        },

        // Neutral/Gray Palette (enhanced)
        "app-gray": {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#EEEEEE",
          300: "#E0E0E0",
          400: "#BDBDBD",
          DEFAULT: "#9E9E9E",
          500: "#9E9E9E",
          600: "#757575",
          700: "#616161",
          800: "#424242",
          900: "#212121",
        },

        // Semantic colors (keeping your originals with enhancements)
        "app-background": "#FFFFFF",
        "app-surface": "#F8F9FA",
        "app-surface-variant": "#F1F3F4",
        "app-pending": "#E8F5E8",
        "app-text-primary": "#212121",
        "app-text-secondary": "#757575",
        "app-text-tertiary": "#9E9E9E",
        "app-border": "#E0E0E0",
        "app-divider": "#EEEEEE",

        // Additional semantic colors
        "app-overlay": "rgba(0, 0, 0, 0.5)",
        "app-shadow": "rgba(0, 0, 0, 0.1)",

        // Dark Mode Colors
        "app-dark": {
          // Backgrounds
          "bg-primary": "#0F0F0F", // Main dark background
          "bg-secondary": "#1A1A1A", // Secondary dark background
          "bg-tertiary": "#242424", // Tertiary dark background
          "bg-elevated": "#2A2A2A", // Elevated surfaces (cards, modals)
          "bg-hover": "#333333", // Hover states

          // Surfaces
          surface: "#1E1E1E", // Card/surface background
          "surface-variant": "#292929", // Alternative surface
          "surface-elevated": "#2D2D2D", // Elevated card background

          // Borders & Dividers
          border: "#3A3A3A", // Border color
          "border-light": "#2F2F2F", // Lighter border
          divider: "#333333", // Divider lines

          // Text Colors
          "text-primary": "#FFFFFF", // Primary text
          "text-secondary": "#B3B3B3", // Secondary text
          "text-tertiary": "#808080", // Tertiary/muted text
          "text-disabled": "#5A5A5A", // Disabled text
          "text-inverted": "#0F0F0F", // Text on light backgrounds

          // Interactive Elements
          interactive: "#404040", // Interactive elements bg
          "interactive-hover": "#4A4A4A", // Hover state
          "interactive-active": "#525252", // Active/pressed state

          // Status Colors (adjusted for dark mode)
          success: "#66BB6A", // Success green
          "success-bg": "#1B3A1E", // Success background
          error: "#EF5350", // Error red
          "error-bg": "#3A1B1B", // Error background
          warning: "#FFA726", // Warning orange
          "warning-bg": "#3A2A1B", // Warning background
          info: "#42A5F5", // Info blue
          "info-bg": "#1B2A3A", // Info background

          // Special Purpose
          overlay: "rgba(0, 0, 0, 0.7)", // Modal overlay
          shadow: "rgba(0, 0, 0, 0.5)", // Shadows in dark mode
          highlight: "#3A3A3A", // Highlight/selection
          focus: "#4CAF50", // Focus ring color
        },

        // Dark Mode Primary Colors (adjusted luminosity)
        "app-primary-dark": {
          50: "#1B3A1E", // Darkest
          100: "#2A5A2E",
          200: "#388E3C",
          300: "#43A047",
          400: "#4CAF50",
          DEFAULT: "#66BB6A", // Brighter for dark mode
          500: "#66BB6A",
          600: "#81C784",
          700: "#A5D6A7",
          800: "#C8E6C9",
          900: "#E8F5E9", // Lightest
        },

        // Dark Mode Accent Colors
        "app-accent-dark": {
          50: "#1B2A3A",
          100: "#1E3A5F",
          200: "#1565C0",
          300: "#1976D2",
          400: "#1E88E5",
          DEFAULT: "#42A5F5",
          500: "#42A5F5",
          600: "#64B5F6",
          700: "#90CAF9",
          800: "#BBDEFB",
          900: "#E3F2FD",
        },

        // Dark Mode Danger Colors
        "app-danger-dark": {
          50: "#3A1B1B",
          100: "#5A2A2A",
          200: "#D84315",
          300: "#E64A19",
          400: "#F4511E",
          DEFAULT: "#EF5350",
          500: "#EF5350",
          600: "#E57373",
          700: "#EF9A9A",
          800: "#FFCDD2",
          900: "#FFEBEE",
        },
      },

      // Box shadow utilities using your colors
      boxShadow: {
        "app-sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        app: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        "app-md":
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        "app-lg":
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        "app-xl":
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        "app-2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        "app-primary": "0 4px 14px 0 rgba(76, 175, 80, 0.39)",
      },
    },
  },
  plugins: [],
};
