/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          DEFAULT: '#101114',
          soft: '#181A1F',
          muted: '#23262E',
        },
        ivory: {
          DEFAULT: '#F2F0EA',
          warm: '#E8E4DA',
        },
        electric: {
          DEFAULT: '#315BFF',
          dark: '#2247D8',
          soft: '#5578FF',
        },
        neutralInk: {
          DEFAULT: '#6E717A',
          light: '#A1A5B0',
          dark: '#3A3D45',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.035em',
        widestPlus: '0.22em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
