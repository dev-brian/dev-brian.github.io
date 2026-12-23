# dev-brian.github.io

Portafolio de Brian Romero: https://dev-brian.github.io

Estudiante de Ingeniería en Desarrollo y Gestión de Software en la Universidad Tecnológica de Tlaxcala. Aquí están mis proyectos, mi trayectoria y cómo contactarme, en español e inglés.

## Stack

- React 19 y Vite
- CSS propio, sin frameworks de UI
- pnpm
- Despliegue automático a GitHub Pages con GitHub Actions

## Desarrollo local

```bash
pnpm install
pnpm dev       # servidor local
pnpm lint      # ESLint
pnpm build     # genera dist/
```

## Estructura

- `src/data/content.js`: todos los textos en español e inglés
- `src/components/`: una sección por archivo (portada, proyectos, trayectoria, stack, contacto)
- `src/index.css`: estilos, con modo oscuro automático
- `.github/workflows/deploy.yml`: compila y publica en GitHub Pages en cada push a `main`
