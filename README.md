# Oxígeno, Buenos Aires! — Del Microcentro al Biocentro

Aplicación web interactiva desplegada automáticamente en Netlify (`https://oxigeno-buenos-aires.netlify.app`).

## Módulos incluidos

1. **Simulador Urbano 3D (50 Manzanas del Microcentro)**
   - Demolición quirúrgica virtual a mitad de cuadra preservando edificios patrimoniales (APH).
   - 4 capas de análisis: *Maqueta*, *Plusvalía USD/m²*, *Potencial de Demolición* y *Reconversión de Oficinas*.
   - Etapabilidad por efecto dominó (*Actual → Piloto 4 → Corredor 15 → Red 50*), modelo económico en tiempo real, clima/isla de calor y cámara peatonal en 1ª persona (1.85 m) con control solar real de Buenos Aires (-34.6°).
2. **Recorrido Street View Peatonal (10 Situaciones con Bifurcaciones)**
   - 10 situaciones urbanas conectadas en red con bifurcaciones navegables sobre la escena y minimapa interactivo.
   - Comparador en vivo *Antes (Microcentro Actual) / Después (Biocentro)*, cambio de atmósfera (*Mañana / Atardecer / Noche*) y salto directo a la manzana correspondiente en el Simulador 3D.
3. **Estudio de Renders Arquitectónicos**
   - Comparador deslizable entre el encuadre 3D en vivo y la visualización arquitectónica por programa (*Gastronómico, Estudio, Cultural, Plaza Nativa, Movilidad*) y atmósfera, con generador de prompts arquitectónicos.
4. **Pitch Mode**
   - Presentación guiada de 6 escenas con cámara animada, tarjetas de renders y reproducción automática.

## Deploy automático

Cada `git push` a la rama `main` de este repositorio dispara automáticamente el despliegue en Netlify.
