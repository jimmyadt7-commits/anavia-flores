# Anavia Flores

Catálogo digital y gestión de cotizaciones para Anavia Flores, construido con Next.js y Cloudflare Workers.

## Desarrollo

1. Instala dependencias con `npm install`.
2. Ejecuta la migración de D1 indicada en `migrations/`.
3. Configura `ADMIN_PASSWORD` como secreto del Worker.
4. Inicia desarrollo con `npm run dev` y prepara el Worker con `npm run build:worker`.

El número de WhatsApp está configurado en `src/lib/config.ts` como `50232777319`. No incluyas archivos `.env`, `.dev.vars` ni secretos en Git.
