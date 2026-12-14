# Portafolio de José Gutiérrez

Portafolio en inglés de un estudiante de Ingeniería de Software en la UTP. Presenta proyectos de robótica, sistemas embebidos y desarrollo web con Next.js, React y TypeScript.

| Sección                | Contenido                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------- |
| Inicio                 | Presentación y acceso a los proyectos.                                              |
| FIRST Global Challenge | Trabajo como piloto y mecánico y premios del equipo.                                |
| Proyectos              | Filtros por área y fichas de FIRST Global Challenge, vehículo autónomo y GameVault. |
| Perfil técnico         | Formación en la UTP, voluntariado y herramientas por área.                          |
| Contacto               | Enlaces profesionales a LinkedIn y GitHub.                                          |

Los filtros funcionan en el navegador. El índice completo está disponible cuando JavaScript está desactivado. Las fichas tienen una URL propia bajo `/projects/` y se generan desde los datos del repositorio al compilar.

## Desarrollo local

Usa Node.js 22 o una versión compatible posterior.

```sh
npm ci
npm run dev
```

Abre http://localhost:3000. Para validar los tipos y generar el sitio de producción:

```sh
npm run typecheck
npm run build
```

## Despliegue en Vercel

1. En Vercel, abre **Add New → Project** e importa `ElTitox/Portafolio`.
2. Selecciona **Next.js** como preset y deja la raíz del repositorio como **Root Directory**.
3. Pulsa **Deploy**. El proyecto funciona sin variables de entorno. Una vez conectado, Vercel puede generar vistas previas para ramas y pull requests y publicar desde la rama configurada como producción.

## Actualizar el contenido

Edita `content/portfolio.ts` para cambiar las fichas, los perfiles profesionales y las habilidades. Las secciones principales están en `app/page.tsx` y los colores y fuentes en `app/tokens.css`.

### Photography

La galería de `/photography` lee `content/photography.ts` y sirve las imágenes locales desde `public/photography/`. Para publicar fotos propias, añade los archivos a su resolución original y registra en el catálogo la ruta, el título, la categoría, el texto alternativo y las dimensiones en píxeles. Quita `sample: true` de las imágenes que reemplaces. La portada se configura en `hero`. La página adapta el tamaño de las vistas previas al dispositivo, conserva el encuadre y enlaza a los archivos en resolución original. El enlace de Instagram aparece cuando añades la URL pública a `instagramUrl`.

Los premios de robótica se atribuyen al equipo. Consulta los [resultados oficiales de FIRST Global](https://first.global/press-releases/a-beautiful-week-in-panama-the-2025-first-global-challenge-concludes-awards-announced/).
