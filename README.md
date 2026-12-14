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

1. Para **Gallery**, sube fotos a `portraits`, `landscapes` o `sports`. Cada filtro muestra hasta 10 fotos. Hasta que haya fotos en esas carpetas, la galería muestra una selección de las colecciones. [Carpetas de subida en GitHub](https://github.com/ElTitox/Portafolio/tree/main/public/photography/uploads)
2. En la carpeta elegida, pulsa **Add file → Upload files**, arrastra tus JPG, PNG, WebP o AVIF y confirma con **Commit changes** en `main`. Vercel actualiza la galería después de cada subida.
3. Para **Collections**, pon todas las fotos de cada álbum en una carpeta con su nombre, por ejemplo `Collections/FGC 2025`. El álbum muestra todas las fotos de la carpeta. Puedes crear otro con **Add file → Create new file** usando un nombre como `Mi álbum/.gitkeep` dentro de `Collections` y luego subir las fotos a `Mi álbum`.
4. Para cambiar la portada, deja una sola imagen panorámica en `cover`. Mientras esté vacía se usa la portada de muestra.

Usa nombres descriptivos como `niebla-en-boquete.jpg`. La página usa el nombre para identificar cada foto y adapta las miniaturas a la pantalla. Al abrir una foto se reutiliza la miniatura de la galería. GitHub permite hasta 25 MiB por archivo subido desde su interfaz web.

Al abrir una foto, la galería muestra la apertura, el ISO y la velocidad de obturación que encuentra en el EXIF. Si el editor elimina esos datos, crea un `_details.json` en la misma carpeta. Sus campos son opcionales y se aplican al nombre de archivo exacto.

```json
{
  "niebla-en-boquete.jpg": {
    "alt": "Morning fog over the hills of Boquete",
    "aperture": "f/1.8",
    "iso": 400,
    "shutterSpeed": "1/100 s"
  }
}
```

Los premios de robótica se atribuyen al equipo. Consulta los [resultados oficiales de FIRST Global](https://first.global/press-releases/a-beautiful-week-in-panama-the-2025-first-global-challenge-concludes-awards-announced/).
