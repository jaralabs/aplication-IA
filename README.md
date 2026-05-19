# Eco-Salud Comunitaria

Prototipo móvil navegable para brigadas rurales de fisioterapia ambiental, monitoreo de riesgo hídrico y educación preventiva offline en comunidades vulnerables de Colombia.

## Pantallas incluidas

- Splash screen con identidad Eco-Salud.
- Login con acceso rápido y continuidad offline.
- Dashboard principal con KPIs, alertas, zonas críticas y prioridad de atención.
- Flujo de nueva visita familiar por pasos.
- Reporte ambiental con captura, GPS simulado, tipos de contaminación y riesgo 1-5.
- Mapa comunitario de riesgo con pines por semáforo.
- Dashboard analítico con barras, KPIs y progreso circular.
- Familias, educación offline, perfil y configuración de accesibilidad.

## Enfoque técnico

- HTML, CSS y JavaScript sin dependencias externas.
- Mobile-first, optimizado para Android de gama media y baja.
- Service worker para caché offline cuando se sirve por `localhost`.
- Microinteracciones con CSS ligero y soporte para `prefers-reduced-motion`.
- Controles táctiles grandes, jerarquía clara y texto legible.

## Ejecutar

Abrir `index.html` directamente funciona como prototipo estático. Para probar instalación/offline con service worker:

```bash
python3 -m http.server 4173
```

Luego abrir `http://localhost:4173`.
