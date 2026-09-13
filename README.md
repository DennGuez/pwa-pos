# PWA POS

Aplicación de **punto de venta (POS)** con enfoque **offline-first**, construida como PWA con **Vue 3**, **Vite** y **TypeScript**. Pensada para seguir funcionando sin conexión a internet y sincronizar cuando vuelva la red.

> ⚠️ Proyecto en fase inicial de desarrollo.

## Tecnologías

- **Vue 3** — framework principal
- **Vite** — entorno de desarrollo y build
- **TypeScript**
- **Pinia** — gestión de estado
- **Vue Router** — navegación entre vistas
- **Tailwind CSS 4** — estilos

## Requisitos

- Node.js 20.19+ o 22.12+
- pnpm

## Puesta en marcha

1. Clonar el proyecto

```bash
git clone https://github.com/DennGuez/pwa-pos.git
cd pwa-pos
```

2. Instalar dependencias

```bash
pnpm install
```

3. Levantar el servidor de desarrollo

```bash
pnpm dev
```

## Scripts disponibles

```bash
# Desarrollo con recarga en caliente
pnpm dev

# Type-check + compilar para producción
pnpm build

# Previsualizar el build de producción
pnpm preview

# Verificación de tipos
pnpm type-check
```

## IDE recomendado

VS Code + la extensión oficial de Vue (Volar), desactivando Vetur.

## Licencia

Proyecto de uso personal.
