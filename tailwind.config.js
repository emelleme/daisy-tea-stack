/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,twig,md}"],
  daisyui: {
    themes: [
      "corporate",
      {
        corporate: {
          "primary": "#1e40af",
          "secondary": "#334155",
          "accent": "#f59e0b",
          "neutral": "#64748b",
          "base-100": "#f8fafc",
          "info": "#3b82f6",
          "success": "#10b981",
          "warning": "#f59e0b",
          "error": "#ef4444",
          "color-scheme": "light"
        },
      },
    ],
  },
  theme: {
    extend: {},
  },
}
