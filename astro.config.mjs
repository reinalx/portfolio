// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages (project page): https://reinalx.github.io/portfolio/
  site: 'https://reinalx.github.io',
  base: '/portfolio',
  integrations: [icon()],
});
