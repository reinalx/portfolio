# Portfolio — Andrés Reinaldo Cid

Portfolio personal con tema **"Atlántico Profundo"** (mar / Galicia). Construido con [Astro](https://astro.build), bilingüe ES/EN, estático y rápido.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist (estático)
npm run preview  # sirve /dist localmente
```

> **Nota sobre npm:** este proyecto usa el registro público de npm (fijado en `.npmrc`), porque Astro y `@fontsource` no están disponibles en el registro corporativo de Inditex. Si trabajas en otra máquina sin ese registro, puedes borrar `.npmrc`.

## Cómo personalizar el contenido

Casi todo el texto vive en los diccionarios de idioma:

- Español: [`src/i18n/es.json`](src/i18n/es.json)
- Inglés: [`src/i18n/en.json`](src/i18n/en.json)

Edita ambos para mantener el bilingüe sincronizado. Datos que además hay que tocar en componentes:

| Qué | Dónde |
| --- | --- |
| Tecnologías (skills) | `categories` en [`src/components/Skills.astro`](src/components/Skills.astro) |
| Proyecto open-source (repo, live, tags) | variables al inicio de [`src/components/Projects.astro`](src/components/Projects.astro) |
| TFG (tags) | variables al inicio de `Projects.astro` |
| Email, LinkedIn, GitHub, CV | variables al inicio de [`src/components/Contact.astro`](src/components/Contact.astro) |
| Foto de perfil | reemplaza el placeholder en `About.astro` por `/public/portrait.jpg` |
| CV en PDF | pon `CV.pdf` en `/public` y rellena la variable `cv` en `Contact.astro` |

### Activar el repo del TFG (cuando lo publiques)

En [`src/components/Projects.astro`](src/components/Projects.astro), la tarjeta del TFG tiene un botón "Repo próximamente" deshabilitado. Cámbialo por un enlace real:

```astro
<a href="https://github.com/tu-usuario/tu-tfg" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">
  <span aria-hidden="true">↗</span>
  <span>Ver repositorio</span>
</a>
```

## Deploy

- **Vercel** (recomendado): `git init`, sube el repo a GitHub y conéctalo en Vercel. Detecta Astro automáticamente. Actualiza `site` en [`astro.config.mjs`](astro.config.mjs) con tu dominio final.
- **GitHub Pages**: build a `/dist` y publica esa carpeta (añade `base` en `astro.config.mjs` si el repo no está en la raíz del dominio).

## Estructura

```
src/
  layouts/Base.astro       # <head>, fuentes, meta/OG, motor del toggle ES/EN + reveal
  components/              # Hero, About, Skills, Projects, Contact, Header, WaveDivider
  i18n/                   # es.json, en.json + helper
  styles/global.css       # tokens de diseño "Atlántico Profundo"
public/                   # favicon.svg, og.svg (y tu portrait.jpg / CV.pdf)
```
