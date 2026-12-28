# Reservas de laboratorios de cómputo

Participé en un sistema para consultar disponibilidad, solicitar laboratorios y gestionar horarios.

**Contexto:** Instituto María Montessori, a través de GAMT.

## El problema

Necesitaba coordinar clases y reservas de laboratorios, revisar solicitudes y detectar cruces de horarios.

## Lo que hice

- Participé en el desarrollo del portal docente, el panel administrativo y la API de reservas.
- Implementé reglas de horarios, reprogramaciones, exportación a PDF e integración de correos con Gmail API.
- Integré Make, Google Sheets y extracción PDF/OCR con Python para apoyar la revisión de horarios adjuntos. La automatización forma parte del sistema de reservas.

## Herramientas que usé

Angular, Node.js, MariaDB, Python, Make, Gmail API.

## Resultado o aprendizaje

Probé tres escenarios en una base de prueba: cobertura completa, horario con receso y PDF escaneado. Comprobé los estados esperados: aprobado, pendiente de revisión y aprobado. La automatización se mantuvo dentro del sistema de laboratorios.

## Evidencia pública

Enlazo la demo y las capturas publicadas por GAMT para mostrar el recorrido de la interfaz.

- [Abrir demo de horarios](https://www.gamt.com.pe/demo-horarios/)
- [Ver proyecto en GAMT](https://www.gamt.com.pe/)
