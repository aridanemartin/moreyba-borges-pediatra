# Moreyba Borges · Pediatra

Web de la **Dra. Moreyba Borges**, pediatra neonatóloga en Las Palmas de Gran Canaria: portada, sobre mí, blog
de consejos y novedades, talleres para familias y contacto.

Construida con [Astro](https://astro.build) y **Sanity Studio** incrustado en `/admin`: todo el contenido (artículos,
talleres, textos de portada, foto, contacto y datos legales) se edita desde el panel, sin tocar código.

## Stack

| Pieza         | Notas                                                                      |
| ------------- | -------------------------------------------------------------------------- |
| Astro 7       | Salida estática. El contenido se lee de Sanity al compilar.                |
| Sanity Studio | `@sanity/astro`, panel en `/admin`. Proyecto `v4d6mh6d`, dataset `production` (público). |
| Estilos       | CSS propio (`src/styles/global.css`). Paleta creada en Adobe Color con los colores del logo: azul, turquesa y rosa de acento. |
| Tipografías   | Fraunces y Nunito, servidas desde el propio dominio (`@fontsource`). Sin Google Fonts. |
| Analítica     | Ninguna. Sin cookies en la parte pública, por eso no hay banner.           |

## Puesta en marcha

```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:4321  ·  panel en http://localhost:4321/admin
```

| Comando          | Qué hace                                          |
| ---------------- | ------------------------------------------------- |
| `npm run dev`    | Servidor de desarrollo.                           |
| `npm run build`  | Genera el sitio estático en `dist/`.              |
| `npm run check`  | `astro check` (tipos y plantillas).               |
| `npm test`       | Pruebas unitarias (`tests/`).                     |
| `npm run verify` | Todo lo anterior. Debe pasar antes de cada commit. |

## Variables de entorno

| Variable                   | Efecto                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| `PUBLIC_SANITY_PROJECT_ID` | `v4d6mh6d`. No es secreto: viaja en cada petición pública.                                  |
| `PUBLIC_SANITY_DATASET`    | `production`.                                                                              |
| `PUBLIC_SITE_URL`          | Dominio público, para canonical, sitemap y Open Graph.                                     |
| `PUBLIC_INDEXABLE`         | Solo `"true"` quita el `noindex` y anuncia el sitemap en `robots.txt`. Ponerlo **solo en Production** cuando los datos legales estén completos. |

Son variables de compilación: tras cambiarlas en Vercel hay que volver a desplegar.

## Contenido (panel `/admin`)

El menú del panel sigue el orden de la web:

1. **Blog: consejos y novedades** (`articulo`). Cada artículo tiene tema, fecha, resumen, portada, contenido con
   títulos, listas, destacados, enlaces y fotos, y el enlace a la publicación original de Instagram.
   Los temas (`sanity/schemas/categorias.ts`) generan `/blog/tema/<tema>`.
2. **Talleres** (`taller`). Los que tienen fecha futura y no están marcados como «Ya celebrado» salen en portada y
   en `/talleres`; el resto pasa a «Ediciones anteriores». Sin enlace de reserva propio, el botón abre WhatsApp con
   un mensaje ya escrito.
3. **Sobre mí y portada** (`perfil`, ficha única).
4. **Contacto y consulta** (`contacto`, ficha única). Si rellenas «Página para pedir cita», todos los botones
   «Pedir cita» llevan ahí; si la dejas vacía, abren WhatsApp.
5. **Datos legales** (`legal`, ficha única). Lo que falte aparece marcado como «pendiente» en el aviso legal y la
   privacidad.

El contenido inicial se creó a partir de las 15 publicaciones de
[@moreybaborgespediatra](https://www.instagram.com/moreybaborgespediatra/) (diciembre de 2026): siete carruseles de
consejos convertidos en artículos, tres novedades (presentación, taller con nueva fecha y curso de RCP neonatal),
los dos talleres de primeros auxilios y el perfil. El reel y el carrusel «¿Tu bebé tiene frío?» eran el mismo
contenido y quedaron en un solo artículo.

## Despliegue

- Vercel, proyecto `moreyba-borges-pediatra`, conectado a este repositorio: cada push a `main` despliega a
  producción y cada rama genera su vista previa.
- `vercel.json` reescribe `/admin/*` al Studio y añade cabeceras de seguridad.
- La web es estática, así que cada cambio publicado en Sanity lanza una nueva compilación: el webhook de Sanity
  «Vercel: reconstruir web» (`npx sanity hooks list`) llama al *deploy hook* `sanity-publish` de Vercel
  (`npx vercel deploy-hooks list`). Los cambios se ven en la web en uno o dos minutos.
- Orígenes CORS de Sanity (con credenciales): `http://localhost:4321` y `https://moreyba-borges-pediatra.vercel.app`.
  Al estrenar dominio propio, añádelo con `npx sanity cors add https://<dominio> --credentials`.

## Pendiente antes de indexar

- Completar **Datos legales** en el panel: nombre completo, NIF, domicilio, correo y número de colegiada
  (LSSI art. 10). Después, `PUBLIC_INDEXABLE=true` en Production y volver a desplegar.
- Confirmar con Moreyba el **WhatsApp de citas** (ahora el 633 09 03 03, que es el de FisioEGE) y si ya pasa consulta
  en FisioEGE Juan XXIII (en Instagram dice «muy pronto»).
- Invitar a Moreyba al proyecto de Sanity (`npx sanity users invite <correo> --role editor`).
- Dominio propio.
