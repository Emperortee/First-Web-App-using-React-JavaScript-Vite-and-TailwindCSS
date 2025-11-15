import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss()
  ],
  css: {
    postcss: {
      plugins: [
        {
          postcssPlugin: 'tailwind-dark-mode',
          Once(root, { result }) {
            root.append('@custom-variant dark (&:is(.dark *));')
          }
        }
      ]
    }
  }
});