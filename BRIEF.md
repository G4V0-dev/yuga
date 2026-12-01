# Yuga — brief de construcción

Ecommerce de una boutique de prendas de lana (bufandas, sacos, gorros, pantuflas, adornos).
Marca: **Yuga**. Idioma de la interfaz: **español (Colombia)**. Moneda: **COP**.

## Stack (no negociable)

- Next.js 14 con App Router + TypeScript en modo estricto + Tailwind CSS.
- pnpm como gestor de paquetes.
- Sin base de datos: el catálogo vive en `src/data/productos.ts` (tipado).
- Carrito en el cliente con `localStorage`, sin backend.
- `framer-motion` solo para las animaciones de bienvenida.
- Tests con Vitest. Sin Playwright en este proyecto (la verificación E2E la hace el orquestador).

## Tono visual

Nórdica cálida y artesanal. Paleta:
- hueso `#F7F3EC` (fondo)
- beige `#E4D9C7` (superficie)
- terracota `#B5643F` (acento primario)
- oliva `#4E5B43` (acento secundario)
- tinta `#2B2622` (texto)

Tipografía: serif para títulos (Fraunces o similar vía `next/font`), sans para texto (Inter).
Sin imágenes remotas: usar `next/image` con `unoptimized` o CSS puro y placeholders generados con gradientes y texturas CSS. No inventar URLs de fotos.

## Alcance funcional

1. **Inicio** — hero con la marca, animación de bienvenida, tres colecciones destacadas, grid de productos destacados.
2. **Catálogo** `/productos` — grid filtrable por categoría (bufandas, sacos, gorros, pantuflas, adornos) y ordenable por precio. Filtros en la URL (query params) para que sean compartibles.
3. **Detalle** `/productos/[slug]` — galería placeholder, variantes de color y talla, selector de cantidad, botón de añadir, stock, descripción, materiales y cuidados.
4. **Carrito** — el corazón del trabajo. Requisitos detallados abajo.
5. **Checkout simulado** `/checkout` — formulario de envío validado, resumen del pedido, y pantalla de confirmación con número de pedido generado localmente. No procesa pagos reales.
6. **Páginas legales mínimas**: `/envios`, `/devoluciones`.

## El carrito: requisitos de usabilidad (esto se evalúa)

El carrito debe ser **excelente**, no correcto. Criterios que se van a verificar:

- **Drawer lateral** que se abre al añadir, sin perder la página ni el scroll.
- **Persistencia** en `localStorage`, con versión de esquema para poder migrar.
- **Feedback inmediato**: al añadir, el producto aparece con una animación breve y un toast o contador que se actualiza en el header.
- **Edición en el lugar**: cambiar cantidad con +/− y con input numérico, borrar en un clic, sin recargas.
- **Deshacer**: al eliminar, ofrecer "deshacer" durante unos segundos.
- **Estado vacío** con sugerencia de producto, no un mensaje muerto.
- **Barra de progreso de envío gratis**: a partir de un umbral (ej. $250.000 COP), mostrando cuánto falta.
- **Totales claros**: subtotal, envío, total. Sin sorpresas en el checkout.
- **Agrupación por variante**: misma referencia con distinto color/talla son líneas distintas y se muestran así.
- **Avisos de stock**: si la cantidad pedida supera el stock, avisar en el momento.
- **Sincronización entre pestañas** con el evento `storage`.
- **Accesibilidad**: foco atrapado en el drawer, `Esc` para cerrar, `aria-live` para anuncios de cambio, roles correctos, navegable con teclado.
- **Rendimiento**: el drawer no debe re-renderizar el grid completo; el estado del carrito va en un contexto dedicado con selectores.
- **Responsive real**: en móvil el drawer ocupa la pantalla completa con el botón de cerrar alcanzable con el pulgar.

## Animaciones de bienvenida

- Entrada del hero: revelado escalonado de título y subtítulo (framer-motion, `prefers-reduced-motion` respetado).
- Transición de entrada del grid de productos al hacer scroll.
- Animación de apertura/cierre del drawer con muelle suave.
- Nada debe bloquear la interacción ni retrasar el primer render útil.

## Reglas de calidad

- TypeScript estricto, sin `any` implícito.
- Componentes de servidor por defecto; `"use client"` solo donde haya estado o efectos.
- Nada de `useEffect` para derivar estado que pueda calcularse en render.
- Sin comentarios en el código.
- Sin `console.log`.
- Cada componente con su test cuando tenga lógica (reductor del carrito, formateo de precios, validación del formulario).
- `pnpm build` y `pnpm test` deben pasar antes de dar nada por terminado.

## Definición de terminado

- `pnpm install && pnpm build` sin errores ni advertencias de tipos.
- `pnpm test` en verde.
- `pnpm dev` levanta y las rutas `/`, `/productos`, `/productos/[slug]`, `/checkout` responden 200.
- El carrito funciona completo: añadir, editar, borrar, deshacer, persistir, sincronizar entre pestañas.
