# Portfolio · Martín Gioia Navarro

Sitio estático hecho con [Astro](https://astro.build).

## Usarlo en tu compu

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la carpeta dist/
```

## Páginas

| Ruta | Archivo |
|---|---|
| `/` | `src/pages/index.astro` |
| `/sobre-mi/` | `src/pages/sobre-mi.astro` |
| `/casos/plataforma/` | `src/pages/casos/plataforma.astro` |
| `/casos/vsr/` | `src/pages/casos/vsr.astro` |
| `/casos/romero-service/` | `src/pages/casos/romero-service.astro` |
| `/casos/mypocket/` | `src/pages/casos/mypocket.astro` |

Las imágenes de cada página están en `public/` con la misma ruta (por ejemplo `public/casos/vsr/img/`).

## Pendientes

- **CV:** está en `public/CV-MartinGioiaNavarro-UXDesigner.pdf`. Para actualizarlo, reemplazá ese archivo con el mismo nombre.
- **Dominio:** cambiar `site` en `astro.config.mjs` (y las URLs de `og:url` / `canonical`) cuando esté elegido.
