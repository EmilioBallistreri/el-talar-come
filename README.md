# El Talar Come

Aplicación web progresiva (PWA) para celular y computadora que reúne los comercios gastronómicos de **El Talar de Mendiolaza (Córdoba, Argentina)** organizados por momento del día: **Desayunos**, **Almuerzos**, **Meriendas** y **Cenas**.

## Funcionalidades principales

- **Registro inicial con sesión persistente**: al ingresar por primera vez se solicita nombre y apellido, número de teléfono y correo electrónico. La sesión queda iniciada automáticamente en el dispositivo (`localStorage`) y los datos pueden editarse desde la sección **Perfil**.
- **Categorías por momento del día**: Desayunos, Almuerzos, Meriendas y Cenas, con sugerencia automática según la hora actual.
- **22 comercios reales de El Talar de Mendiolaza**: relevados a lo largo de Av. Martín Tissera y alrededores, con dirección, horarios habituales, modalidades (salón, retiro, delivery), oferta destacada, contacto por WhatsApp/teléfono y enlace directo a Google Maps.
- **Buscador y filtros**: búsqueda instantánea por nombre o plato (ej. *empanadas*, *pizza*, *sin TACC*, *café*, *lomito*) y filtro por modalidad de servicio.
- **Favoritos**: lista personal persistente para guardar los comercios preferidos.
- **Instalable en celular y computadora (PWA)**: cuenta con `manifest.webmanifest` y `Service Worker`.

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

Todos los comercios se encuentran centralizados en [`src/data/businesses.ts`](src/data/businesses.ts). Solo tenés que agregar o modificar objetos dentro del arreglo `BUSINESSES`.
