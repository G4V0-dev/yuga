# Yuga → export estático para GitHub Pages

## Objetivo

Convertir la app Next.js existente en un sitio **estático** desplegable en GitHub Pages.
Sin servidor Node, sin API, sin backend. El carrito sigue viviendo en `localStorage`.

## Requisitos duros

1. `next.config.mjs`: añadir `output: "export"`, `basePath: "/yuga"`, `assetPrefix: "/yuga/"`,
   `trailingSlash: true`, `images.unoptimized` ya está. Reescribir el archivo, no parchear a ciegas.
2. `/productos/[slug]` ya tiene `generateStaticParams`; verificar que cubre los 15 slugs.
3. `/checkout/confirmacion` es dinámica (`ƒ`). **No puede quedar así en un export.** Convertirla a
   ruta estática `/checkout/confirmacion` que lea el número de pedido de `searchParams` en cliente
   (`useSearchParams` dentro de un componente `"use client"` envuelto en `Suspense`) o de
   `sessionStorage`. Elegir la opción más simple que funcione sin servidor y que no rompa el checkout.
4. Cualquier `useSearchParams` nueva debe ir dentro de `<Suspense>` o el build falla con
   `missing-suspense-with-csr-bailout`.
5. `assetPrefix` y `basePath` rompen las rutas absolutas escritas a mano: revisar `next/link`,
   `next/image` y cualquier `href="/..."` en componentes. Usar `next/link` (aplica basePath solo)
   y evitar strings absolutos de assets en `public/`.
6. Añadir `public/.nojekyll` para que Pages no ignore carpetas con guion bajo (`_next`).
7. Script `deploy:gh` en `package.json`: `next build && npx gh-pages -d out -t -b gh-pages`.
   Añadir `gh-pages` como devDependency.

## Autochecks obligatorios (pegar salida real)

1. `pnpm tsc --noEmit`
2. `pnpm test` — los 43 tests deben seguir verdes
3. `pnpm build` — debe decir `Export successful` y generar `out/`
4. `ls out/` y `ls out/productos/ | head` — verificar `index.html`, `productos/index.html`, un `[slug]/index.html`
5. `grep -c "_next" out/index.html` — confirmar que las rutas de assets llevan `/yuga/_next/`
6. `npx serve out -l 4300` en background y comprobar con `curl -s -o /dev/null -w "%{http_code}" http://localhost:4300/yuga/` → 200

## Lo que NO debes hacer

- No toques la lógica del carrito, los tests ni el diseño.
- No añadas backend, API routes ni server actions.
- No cambies textos ni precios.
- No dejes `output: "standalone"` ni funciones dinámicas.
