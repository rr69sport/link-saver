# Link Saver: migración a Astro + Svelte

## Ramas

- `with-astro-svelte`: rama de trabajo. Todo el desarrollo y las comprobaciones se hacen aquí; no se borra.
- `main`: rama publicada (versión Astro + Svelte). Un push a `main` ejecuta `.github/workflows/deploy.yml` y actualiza GitHub Pages.
- `vanilla` (y el tag `vanilla-v1`): versión original sin framework, congelada. No se modifica ni se despliega.

Flujo de publicación: trabajar en `with-astro-svelte` → pasar la sección Verificación → `git switch main` → `git merge --ff-only with-astro-svelte` → `git push origin main` → comprobar que Actions termina bien y que `https://rr69sport.github.io/link-saver/` responde.

## Contexto

Link Saver es hoy una app vanilla (HTML + CSS BEM + JS con módulos ES, ~1800 líneas) que guarda enlaces en `localStorage` y se publica como sitio estático (GitHub Pages, repo `rr69sport/link-saver`). Se migra a Astro (páginas/layout estáticos) con Svelte 5 (islas interactivas) y TypeScript, manteniendo **funcionalidad, aspecto y claves de `localStorage` idénticos** (`items`, `link-saver:theme`, `link-saver:sort`, `link-saver:view`) para no perder los datos de los usuarios.

## Convenciones

Aplicar las skills `rr-code-style-base`, `rr-astro-style`, `rr-javascript-typescript-style`, `rr-css-style`, `rr-html-style` y `rr-utils-services-libs-pattern`:

- Código, comentarios, archivos e ids en inglés; texto visible en español y `lang="es"`.
- PNPM, módulos ES y dependencias con versión exacta (sin `^` ni `~`).
- Tipos con sufijo `Type` (excepto `Props`), alias `@/`, subcomponentes con el nombre del padre como prefijo, estilos con scope.
- Formato actual: sin `;`, comillas simples, 120 columnas.
- Consultar la documentación oficial (Context7 / MDN) antes de escribir código.

## Versiones objetivo (verificadas con `npm view`, 2026-11-29)

Solo **TypeScript** requiere una versión anterior a la última.

| Paquete                                        | Última                              | Usar      | Motivo                                                                                                                                               |
| ---------------------------------------------- | ----------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **typescript**                                 | 7.0.2                               | **6.0.3** | `@astrojs/svelte`, `@astrojs/check` y `svelte-check` aceptan `^5 \|\| ^6`; `typescript-eslint` exige `<6.1.0`. Subir a 7 cuando los peers lo admitan |
| astro                                          | 7.4.13                              | 7.4.13    | Node >= 22.23.4. Incluye su Vite: no instalar `vite` aparte                                                                                          |
| svelte                                         | 5.59.2                              | 5.59.2    | runes                                                                                                                                                |
| @astrojs/svelte                                | 9.1.6                               | 9.1.6     |                                                                                                                                                      |
| @astrojs/check                                 | 0.9.12                              | 0.9.12    |                                                                                                                                                      |
| svelte-check                                   | 4.7.8                               | 4.7.8     |                                                                                                                                                      |
| eslint / @eslint/js / globals / prettier       | 10.16.0 / 10.0.1 / 17.14.0 / 3.10.1 | igual     | ya en el repo                                                                                                                                        |
| typescript-eslint                              | 8.74.0                              | 8.74.0    |                                                                                                                                                      |
| eslint-plugin-astro                            | 3.2.3                               | 3.2.3     | instalar también sus peers `eslint-plugin-jsx-a11y` y `eslint-plugin-jsx-a11y-x`                                                                     |
| eslint-plugin-svelte                           | 3.24.1                              | 3.24.1    |                                                                                                                                                      |
| prettier-plugin-astro / prettier-plugin-svelte | 1.1.2 / 4.2.0                       | igual     |                                                                                                                                                      |
| vitest                                         | 5.1.2                               | 5.1.2     | configurar con `getViteConfig` de `astro/config`                                                                                                     |
| nanoid                                         | 6.0.2                               | 6.0.2     | sustituye el import por CDN                                                                                                                          |

Antes de instalar, reconfirmar con `npm view` por si hay versiones nuevas.

## Estructura destino

```
src/
├── pages/index.astro
├── layouts/Layout.astro            # head, script anti-FOUC del tema
├── sections/                       # Header, Footer (Astro)
├── components/                     # Svelte, prefijo del padre
│   ├── LinkSaverApp.svelte         # isla raíz
│   ├── LinkForm / LinkFilters / LinkSortControls (incluye vista)
│   ├── LinkList / LinkListItem / LinkListEmpty
│   ├── LinkEditModal / ConfirmModal / Modal (wrapper de <dialog>)
│   └── ThemeSwitcher
├── stores/links.svelte.ts          # estado con runes
├── services/                       # local-storage.service.ts, preferences.service.ts
├── utils/                          # canonical-tag.ts, sort-items.ts, validate-url.ts
├── constants/storage-keys.ts
├── styles/globals.css              # tokens, tema claro/oscuro, base
├── types.d.ts
└── env.d.ts
```

| Actual                | Destino                                                                              |
| --------------------- | ------------------------------------------------------------------------------------ |
| `js/services/*.js`    | `src/services/*.service.ts` (lógica intacta, tipada)                                 |
| `js/utils/*.js`       | `src/utils/*.ts` (`validate_url.js` → `validate-url.ts`)                             |
| `js/types/types.d.ts` | `src/types.d.ts`; `cdn-modules.d.ts` se elimina                                      |
| `js/handlers/*.js`    | componentes Svelte + `links.svelte.ts` (`viewState` → `$state`, render → `$derived`) |
| `index.html`          | `Layout.astro` + `index.astro` + secciones + islas                                   |
| `css/styles.css`      | tokens/tema/base → `globals.css`; resto en `<style>` con scope por componente        |
| nanoid por CDN        | dependencia npm `nanoid`                                                             |

## Pasos

Un commit por paso.

0. **Preparación**: estar en `with-astro-svelte`; verificar `node >= 22.23.4` y `pnpm`.
1. **Esqueleto**: `package.json` (`type: module`, scripts `dev`, `build`, `preview`, `check`, `lint`, `format`, `test`), instalar dependencias con `-E`, `astro.config.mjs` (`svelte()`, `site: 'https://rr69sport.github.io'`, `base: '/link-saver'`), `svelte.config.js` (`vitePreprocess`), `tsconfig.json` con `astro/tsconfigs/strict` y alias `@/*`, `.gitignore` (`.astro/`, `dist/`). Comprobar que `pnpm dev` arranca.
2. **Lógica pura**: mover y tipar types, constantes, utils y services sin cambiar comportamiento (mantener `try/catch` de storage y nombres de clave). Añadir Vitest para `canonical-tag`, `sort-items`, `validate-url` y servicios con `localStorage` simulado.
3. **Layout y estilos globales**: `Layout.astro`, script inline anti-parpadeo del tema (`is:inline`), `globals.css`, `Header.astro`, `Footer.astro`.
4. **Estado y componentes Svelte** (de hoja a raíz): `links.svelte.ts` (`$state` para items, query, tag, orden, vista, editingId, pendingDelete; `$derived` para tags y lista visible; acciones add/update/remove/clear) y componentes en orden `ThemeSwitcher` → `Modal` → `ConfirmModal` → `LinkEditModal` → `LinkList*` → `LinkFilters` → `LinkSortControls` → `LinkForm` → `LinkSaverApp`. Conservar ARIA, `aria-pressed`, `<dialog>` + `showModal()`, cierre por backdrop, foco inicial, error temporal de 2 s. Leer `localStorage` solo en cliente (`onMount`). Decidir `client:load` o `client:only="svelte"` al probar.
5. **Ensamblado y limpieza**: `index.astro`; borrar `index.html`, `css/`, `js/`, `jsconfig.json` tras verificar paridad; ESLint flat config (`typescript-eslint`, `eslint-plugin-astro`, `eslint-plugin-svelte`) y Prettier con plugins; actualizar `README.md`.
6. **Despliegue**: `.github/workflows/deploy.yml` con `withastro/action` + `actions/deploy-pages`, disparado por push a `main`; verificar que `base` resuelve bien bajo `/link-saver/`. El entorno `github-pages` del repo admite `main` y `with-astro-svelte`.

El merge a `main` y el push solo se hacen cuando se solicita. El PR hacia `main` solo se abre si se solicita.

## Verificación

- `pnpm check`, `pnpm lint`, `pnpm test` y `pnpm build` sin errores; `pnpm preview` bajo `/link-saver/`.
- Paridad manual contra la versión original (rama `vanilla` o tag `vanilla-v1`): añadir, validar (URL no http/https, título vacío, error 2 s), editar, borrar uno, borrar todo con confirmación, búsqueda, filtro por tag, orden fecha/alfabético (ciclo none → asc → desc), vista lista/cuadrícula, tema Sistema/Claro/Oscuro sin parpadeo, cierre de modales por backdrop/Escape, estado vacío con y sin filtro.
- **Compatibilidad de datos**: cargar la versión nueva con `localStorage` poblado por la vanilla (incluidos enlaces sin `createdAt`) y comprobar que se conservan lista, preferencias y orden.
- Revisión visual en claro/oscuro y ancho móvil; accesibilidad básica (teclado, foco en modales).

## Riesgos

- TypeScript 6.0.3 en lugar de 7.0.2 por peers: revisar al actualizar dependencias.
- `localStorage` no existe en build/SSR: toda lectura va en cliente.
- `eslint-plugin-astro` 3.x declara peers de a11y; instalarlos o ignorarlos de forma explícita.
- `base: '/link-saver'` asume project page; ajustar si hay dominio propio.
