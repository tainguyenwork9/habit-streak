/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Adaptive colors using CSS variables (auto-switch light/dark)
        "background": "var(--color-background)",
        "surface": "var(--color-surface)",
        "surface-container": "var(--color-surface-container)",
        "surface-container-low": "var(--color-surface-container-low)",
        "surface-container-high": "var(--color-surface-container-high)",
        "surface-container-highest": "var(--color-surface-container-highest)",
        "surface-variant": "var(--color-surface-variant)",
        "on-surface": "var(--color-on-surface)",
        "on-surface-variant": "var(--color-on-surface-variant)",
        "outline-variant": "var(--color-outline-variant)",
        "outline": "var(--color-outline)",
        "primary-container": "var(--color-primary-container)",
        "on-primary-container": "var(--color-on-primary-container)",
        "primary-fixed-dim": "var(--color-primary-fixed-dim)",
        "primary-fixed": "var(--color-primary-fixed)",
        "error-container": "var(--color-error-container)",
        "on-error-container": "var(--color-on-error-container)",

        // Static colors (same in both modes)
        "primary": "#2563EB",
        "on-primary": "#FFFFFF",
        "secondary": "#22C55E",
        "tertiary": "#F59E0B",
        "tertiary-container": "#F59E0B",
        "error": "#EF4444",
      },
      borderRadius: {
        "DEFAULT": "8px",
        "lg": "16px",
        "xl": "18px",
        "full": "9999px"
      },
      spacing: {
        "lg": "24px",
        "md": "16px",
        "gutter": "24px",
        "container-margin": "32px",
        "xxl": "64px",
        "xl": "40px",
        "base": "8px",
        "sm": "12px",
        "xs": "4px"
      },
      fontSize: {
        "headline-md": ["20px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "mono-sm": ["12px", { "lineHeight": "1.2", "fontWeight": "400" }],
        "label-md": ["14px", { "lineHeight": "1.4", "fontWeight": "500" }],
        "headline-sm": ["16px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "headline-lg": ["28px", { "lineHeight": "1.3", "fontWeight": "700" }],
        "body-lg": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
        "label-sm": ["12px", { "lineHeight": "1.2", "fontWeight": "500" }],
        "display-xl": ["36px", { "lineHeight": "1.2", "fontWeight": "800" }],
        "body-md": ["14px", { "lineHeight": "1.5", "fontWeight": "400" }]
      }
    },
  },
  plugins: [],
}
