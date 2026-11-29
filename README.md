# GestorPro — Paquete Corregido

Desarrollado por **Joelbi José Salazar Vargas**.

Archivos incluidos en este paquete:
- `index.html`: Aplicación completa de GestorPro con atribución actualizada, textos de planes y roles unificados (ES/EN/PT) y enlace a `./manifest.json` y `./styles.css`.
- `manifest.json`: Configuración PWA (`start_url: "./index.html"`, `scope: "./"`, íconos `./icono-192.png` y `./icono-512.png`).
- `styles.css`: Hoja de estilos encapsulada con `@layer base` para mantener compatibilidad con Tailwind CSS.
- `sw.js`: Service Worker (`gestorpro-v11-github`) con soporte offline y caché de recursos principales.

Las imágenes `./icono-192.png`, `./icono-512.png` y `./qr-pago-movil.jpg` permanecen en tu repositorio.
