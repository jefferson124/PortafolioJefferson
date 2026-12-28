# Portafolio de Jefferson Calderón Ponce

Portafolio estático de desarrollo web, Android, automatización y soporte TI. Incluye cinco fichas de proyecto, aportes personales y enlaces a las demostraciones públicas de GAMT.

## Abrir

Abre `index.html` en tu navegador. No necesita instalación, compilación ni conexión para mostrar el contenido. Las demos y enlaces externos necesitan internet.

También puedes servir esta carpeta con cualquier servidor web estático. Por ejemplo, si tienes Python: `python -m http.server 8080 --bind 127.0.0.1` y abre `http://127.0.0.1:8080`.

## Proyectos

- [Help Desk de TI en Jira — Montessori](proyectos/help-desk.md)
- [Sistema de reservas de laboratorios](proyectos/laboratorios.md), incluida su automatización.
- [AppControlFatiga](proyectos/fatiga.md)
- [Mejora visual de la web de Montessori](proyectos/web-montessori.md), como proyecto separado.
- [Web corporativa de GAMT](proyectos/web-gamt.md)

## Qué contiene esta entrega

- `ambient.css`: conexiones de fondo animadas con CSS/SVG, sin interacción y con alternativa estática para movimiento reducido.

- `index.html`: portafolio con contenido completo, incluso sin JavaScript.
- `styles.css`: presentación adaptable a móvil y escritorio.
- `app.js`: filtros y navegación entre proyectos.
- `motion.css`: diseño de la portada, tipografía, profundidad y presentación de los proyectos.
- `motion.js`: selección de proyectos en el portátil y movimiento respetando la preferencia de movimiento reducido.
- `personal.css`: paleta oscura, legibilidad y presentación de proyectos, habilidades y contacto.
- `assets/espacio-tecnologico.webp`: ilustración conceptual original generada para la sección sobre mi forma de trabajar.
- `assets/manrope.ttf` y `assets/OFL-Manrope.txt`: tipografía local con su licencia abierta.
- `proyectos/`: fichas editables en Markdown, aptas para reutilizar en un repositorio público de portafolio.
- `proyectos.json`: contenido estructurado de las fichas.
- `assets/CV_Jefferson_Calderon.pdf`: copia del CV actualizado.
- `assets/icon.svg`: icono original del portafolio.

Esta entrega contiene únicamente el código original de la presentación del portafolio, textos descriptivos y el CV. No contiene código fuente, credenciales, bases de datos, adjuntos, manuales internos ni capturas privadas de los proyectos de GAMT o Montessori.

Los esquemas visuales son ilustraciones propias y se identifican como tales. No son capturas reales. El contenido describe mi participación y no implica autoría exclusiva de todo el trabajo del equipo.

## Evidencia pública

- [Sitio corporativo de GAMT](https://www.gamt.com.pe/): publica capturas de horarios y Control de Fatiga y enlaza sus demos.
- [Demo de horarios](https://www.gamt.com.pe/demo-horarios/).
- [Demo de Control de Fatiga](https://www.gamt.com.pe/demo-fatiga/).

Las rutas de las demos corresponden a los enlaces publicados en la página principal de GAMT. Las demos son externas y su disponibilidad depende de GAMT; si alguna no abre, usa el enlace a la página principal. La demo web de Control de Fatiga no equivale a probar su APK Android. La demo de reservas no demuestra las integraciones del entorno productivo.

El Help Desk de Montessori y la mejora de su sitio institucional se presentan como casos descriptivos, sin una demo pública verificada. No se publican cifras de adopción ni mejoras porcentuales sin una medición acreditada.

## Publicar cuando lo decidas

El sitio está preparado para GitHub Pages, Cloudflare Pages o cualquier alojamiento estático. Aún no está publicado.

Para GitHub Pages puedes crear un repositorio **nuevo** de portafolio, subir únicamente esta carpeta y seleccionar la rama y carpeta de publicación desde Settings → Pages. No necesitas cambiar la visibilidad de los repositorios privados de tus proyectos. Revisa las opciones vigentes del alojamiento al publicarlo.

El perfil enlazado es `https://github.com/jefferson124`, proporcionado por el titular. LinkedIn no se incluye porque aún no se proporcionó su URL.
La sección de contacto deja indicado el espacio pendiente para ese enlace. El texto del portafolio utiliza la presentación «egresado de Ingeniería de Sistemas» solicitada en la última revisión; el PDF del CV se conserva como archivo independiente.

## Editar

Para cambios rápidos, modifica `index.html` y las fichas correspondientes en `proyectos/`. `proyectos.json` es una copia descriptiva; la web no lo consulta en tiempo de ejecución. Actualiza la copia del CV cuando cambien tus fechas o documentación.

El CV refleja prácticas iniciadas en septiembre de 2026, finalización prevista a comienzos de enero de 2027 y constancias en trámite, según la última información proporcionada. Comprueba estos estados antes de publicar.


## Capturas de los proyectos

Se incluyen 10 capturas en `assets/capturas/`: laboratorios (3), Control de Fatiga (3), web de Montessori (2) y web de GAMT (2). Las fuentes se registran en `assets/capturas/fuentes.json`. Las imágenes se abren al pulsarlas y se cierran con el botón Cerrar o Escape. No se incluyen capturas de Jira GAMT ni del entorno privado de Help Desk Montessori.

Las capturas se muestran en un solo cuadro por proyecto. Cambian automáticamente cada 2 segundos, con controles anterior/siguiente y pausa. El cambio se pausa al pasar el cursor, enfocar los controles o ampliar una imagen; respeta la preferencia de movimiento reducido.
