# AGENTS.md

- Astro 7 estático + Sanity Studio en `/admin`. Todo el contenido viene de Sanity al compilar (`src/lib/content.ts`).
- Esquemas en `sanity/schemas/`; fichas únicas: `perfil`, `contacto`, `legal` (`SINGLETONS`).
- Textos del panel y de la web en castellano, tuteando (la web habla con familias).
- Antes de hacer commit: `npm run verify`.
- No añadir analítica, Google Fonts ni incrustados de terceros sin consentimiento previo: la política de cookies dice que no hay cookies.
- `PUBLIC_INDEXABLE` solo debe ser `true` en Production cuando los datos legales estén completos.
