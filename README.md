# Link Saver

Aplicación minimalista para guardar, organizar y encontrar enlaces. Todo se almacena en el navegador, sin servidor ni cuenta.

## Funcionalidades

- Guardar enlaces con título y URL (solo `http:` y `https:`).
- Tag automático según el sitio (YouTube, GitHub, LinkedIn, etc.).
- Búsqueda en vivo y filtro por tag.
- Orden por fecha de guardado (más recientes o más antiguos) y alfabético (A → Z, Z → A).
- Vista en lista o en cuadrícula.
- Edición de enlaces desde un modal.
- Borrado individual o total, con confirmación.
- Tema Sistema, Claro u Oscuro.
- Preferencias de tema, orden y vista guardadas entre sesiones.

## Tecnologías

- [Astro](https://astro.build/): páginas y layout estáticos.
- [Svelte 5](https://svelte.dev/) (runes): islas interactivas.
- TypeScript.
- CSS con scope por componente y Custom Properties para el tema.
- [Vitest](https://vitest.dev/): tests de utilidades y servicios.
- ESLint (`typescript-eslint`, `eslint-plugin-astro`, `eslint-plugin-svelte`) y Prettier.
- [nanoid](https://github.com/ai/nanoid): ids de los enlaces.

## APIs del navegador

- `localStorage`: persistencia de enlaces y preferencias. Solo se lee en el cliente.
- `<dialog>` (`showModal()`): modales de edición y confirmación.
- `URL`: validación de enlaces y extracción del dominio.

## Requisitos

- Node.js 22.23.4 o superior.
- [PNPM](https://pnpm.io/).

## Scripts

| Comando        | Qué hace                                         |
| -------------- | ------------------------------------------------ |
| `pnpm dev`     | Servidor de desarrollo                           |
| `pnpm build`   | Genera el sitio estático en `dist/`              |
| `pnpm preview` | Sirve `dist/` en local                           |
| `pnpm check`   | Comprueba tipos (`astro check` y `svelte-check`) |
| `pnpm lint`    | ESLint                                           |
| `pnpm format`  | Prettier                                         |
| `pnpm test`    | Vitest                                           |

El sitio se sirve bajo `/link-saver/` (`base` en `astro.config.mjs`), así que en local la URL es `http://localhost:4321/link-saver/`.

## Estructura

```text
src/
├── pages/index.astro        # Página única
├── layouts/Layout.astro     # Head y script anti-parpadeo del tema
├── sections/                # Header y Footer (Astro)
├── components/              # Islas y componentes Svelte
├── stores/links.svelte.ts   # Estado con runes
├── services/                # localStorage, preferencias y tema
├── libs/                    # filter-items
├── utils/                   # canonical-tag, sort-items, validate-url
├── constants/storage-keys.ts
├── styles/globals.css       # Tokens, tema claro/oscuro y base
└── types.d.ts
tests/                       # Vitest
```

## Datos guardados

Las claves de `localStorage` son las de la versión anterior (vanilla), así que los enlaces y las preferencias existentes se conservan:

- `items`: enlaces guardados.
- `link-saver:theme`: tema (`system`, `light` o `dark`).
- `link-saver:sort`: orden por fecha y alfabético.
- `link-saver:view`: vista (`list` o `grid`).

La versión vanilla sigue disponible en las ramas `main` y `vanilla`.
