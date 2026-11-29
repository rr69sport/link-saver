# Link Saver

Aplicación minimalista para guardar, organizar y encontrar enlaces. Todo se almacena en el navegador, sin servidor ni cuenta.

## Funcionalidades

- Guardar enlaces con título y URL (solo `http:` y `https:`).
- Tag automático según el sitio (YouTube, GitHub, LinkedIn, etc.).
- Búsqueda en vivo y filtro por tag.
- Orden por fecha de guardado (más recientes o más antiguos) y alfabético (A → Z, Z → A).
- Edición de enlaces desde un modal.
- Borrado individual o total, con confirmación.
- Tema Sistema, Claro u Oscuro.
- Preferencias de tema y orden guardadas entre sesiones.

## Lenguajes

- HTML
- CSS puro, con metodología BEM y Custom Properties
- JavaScript vanilla (módulos ES)

## APIs del navegador

- `localStorage`: persistencia de enlaces y preferencias.
- `<dialog>` (`showModal()`): modales de edición y confirmación.
- `URL`: validación de enlaces y extracción del dominio.
- `matchMedia("(prefers-color-scheme: dark)")`: detección del tema del sistema.
- DOM (`createElement`, `textContent`, `dataset`): renderizado seguro de la lista.
