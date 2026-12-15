# El Talar Come

Aplicación web progresiva (PWA) para celular y computadora que reúne los comercios gastronómicos de **El Talar de Mendiolaza (Córdoba, Argentina)** organizados por momento del día: **Desayunos**, **Almuerzos**, **Meriendas**, **Cenas** y **Postres**.

## Funcionalidades principales

- **Registro inicial con sesión persistente y sincronización en Supabase**: al ingresar por primera vez se solicita nombre y apellido, número de teléfono y correo electrónico. Los usuarios, sus favoritos y las sugerencias de comercios se guardan en **Supabase** (con respaldo automático en `localStorage` si no hay conexión).
- **5 categorías**: Desayunos, Almuerzos, Meriendas, Cenas y Postres (heladerías y pastelerías), con sugerencia automática según la hora actual.
- **24 comercios reales de El Talar de Mendiolaza**: con logos, horarios estructurados con indicador **Abierto ahora**, modalidades (salón, retiro, delivery), oferta destacada, WhatsApp/llamada y enlace directo a Google Maps.
- **Buscador sin tildes, filtros y ordenamiento**: búsqueda instantánea sin distinción de acentos, filtro **Abiertos ahora**, filtro por modalidad y ordenamiento.
- **Instalable en celular y computadora (PWA)**: cuenta con íconos PNG (Android/iOS), `manifest.webmanifest` y `Service Worker`.

## Cómo activar Supabase (usuarios, favoritos y sugerencias en la nube)

1. Creá un proyecto gratuito en [supabase.com](https://supabase.com).
2. Abrí **SQL Editor → New query**, pegá el contenido de [`supabase/schema.sql`](supabase/schema.sql) y ejecutalo (**Run**). Esto crea las tablas `usuarios` y `sugerencias` con **Row Level Security** activado (solo vos podés ver el listado completo desde el panel de Supabase).
3. En **Project Settings → API** copiá `Project URL` y `anon public` key:
   - **En local**: copiá `.env.example` a `.env` y pegá los dos valores.
   - **En Vercel**: cargá `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en **Settings → Environment Variables** y hacé **Redeploy**.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Cómo agregar o editar comercios

Todos los comercios se encuentran centralizados en [`src/data/businesses.ts`](src/data/businesses.ts).
