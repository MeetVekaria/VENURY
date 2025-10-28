/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        base: {
          bg: "#0b1020", // deep navy
          surface: "#0f1526",
          fg: "#eef3f7",
          muted: "#aab6c2",
          border: "rgba(255,255,255,0.10)",
        },
        accent: {
          DEFAULT: "#1fc6d3",
          dim: "rgba(31,198,211,0.10)",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["SFMono-Regular", "ui-monospace", "Menlo", "monospace"],
      },
      maxWidth: { container: "72rem" },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 0 0 1px rgba(255,255,255,0.06)",
      },
    },
  },
};
