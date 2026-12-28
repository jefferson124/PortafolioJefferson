# AppControlFatiga

Participé en una aplicación Android para registrar pruebas de atención y consultar resultados sin conexión.

**Contexto:** Proyecto desarrollado durante mis prácticas en GAMT.

## El problema

Necesitaba registrar conductores, sesiones y resultados en Android, incluso cuando el equipo no tuviera conexión.

## Lo que hice

- Participé en el desarrollo del registro de conductores y de los recorridos de las pruebas PVT y OSLER.
- Implementé historial, persistencia local cifrada y exportación de resultados a Excel.
- Comprobé el manejo de interrupciones y la conservación del historial para evitar registros de pruebas incompletas.

## Herramientas que usé

Kotlin, Jetpack Compose, Room, SQLCipher, Excel.

## Resultado o aprendizaje

Probé el funcionamiento sin conexión, la persistencia y las interrupciones en un emulador. Comprobé que las sesiones interrumpidas no se guardaran como resultados completos. Estas pruebas fueron técnicas, no clínicas.

## Evidencia pública

Enlazo la demo web y las capturas de GAMT. La demo permite explorar el recorrido; las comprobaciones de almacenamiento las realicé en Android.

- [Abrir demo de Control de Fatiga](https://www.gamt.com.pe/demo-fatiga/)
- [Ver capturas en GAMT](https://www.gamt.com.pe/)
