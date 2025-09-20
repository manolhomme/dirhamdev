/** @type {import('tailwindcss').Config} */
module.exports = {
  // Spécifie les fichiers que Tailwind doit analyser pour trouver les classes CSS.
  // Ce pattern couvre tous les fichiers pertinents dans notre structure.
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // Ici, vous pouvez étendre le thème par défaut de Tailwind.
    extend: {
      // Par exemple, lier nos variables CSS pour les utiliser avec les classes Tailwind.
      colors: {
        border: "hsl(var(--border))",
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
        // ... etc
      },
      borderRadius: {
        lg: "var(--border-radius)",
        md: "calc(var(--border-radius) - 2px)",
        sm: "calc(var(--border-radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-inter)"], // Lier la police Inter que nous avons définie dans layout.tsx
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'), // Plugin utile pour les animations
    require('@tailwindcss/typography'), // Plugin pour styliser le contenu généré (ex: articles)
    require('@tailwindcss/forms'), // Plugin pour des styles de formulaires de base améliorés
  ],
};