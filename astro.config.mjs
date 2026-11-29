import { defineConfig } from 'astro/config'
import svelte from '@astrojs/svelte'

export default defineConfig({
  site: 'https://rr69sport.github.io',
  base: '/link-saver',
  integrations: [svelte()]
})
