# HoverM — Portfolio (React + Vite)

Proyecto scaffold pensado para una portfolio con estilo "programador + gaming" y arquitectura hexagonal / MVC ligera.

Rápido resumen:

- `npm install`
- Coloca tu CV en `public/cv.pdf` (si ya está en el workspace, el script lo leerá).
- Ejecuta `npm run parse-cv` para generar `src/data/cv.json` desde el PDF (heurístico).
- Ejecuta `npm run dev` para levantar la app en `http://localhost:3000`.

El parseador intenta extraer secciones comunes (Perfil/Sobre, Experiencia, Proyectos, Habilidades, Educación, Contacto). Revisa `src/data/cv.json` después de ejecutar y ajusta manualmente si es necesario.

Si quieres que ejecute la extracción aquí, sube `public/cv.pdf` al workspace y dime para que la ejecute en mi entorno.
