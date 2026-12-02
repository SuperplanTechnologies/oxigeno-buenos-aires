# Oxígeno, Buenos Aires! — Del Microcentro al Biocentro

Aplicación web interactiva publicada automáticamente en **GitHub Pages**:
`https://superplantechnologies.github.io/oxigeno-buenos-aires/`

## Módulos incluidos

1. **Simulador Urbano 3D (50 Manzanas del Microcentro)**
   - Demolición quirúrgica virtual a mitad de cuadra preservando edificios patrimoniales (APH).
   - 4 capas de análisis: *Maqueta*, *Plusvalía USD/m²*, *Potencial de Demolición* y *Reconversión de Oficinas*.
   - Etapabilidad por efecto dominó (*Actual → Piloto 4 → Corredor 15 → Red 50*), modelo económico en tiempo real, clima/isla de calor y cámara peatonal en 1ª persona (1.85 m) con control solar real de Buenos Aires (-34.6°).
2. **Recorrido Street View Peatonal (10 Situaciones con Bifurcaciones)**
   - 10 situaciones urbanas en orden cronológico del día (01 Mañana Café/Flores → 10 Noche "Ojos en la Calle") conectadas en red con bifurcaciones navegables sobre la escena y minimapa interactivo.
   - Comparador en vivo *Antes (Microcentro Actual) / Después (Biocentro)*, cambio de atmósfera (*Mañana / Atardecer / Noche*) y salto directo a la manzana correspondiente en el Simulador 3D.
3. **Estudio de Renders Arquitectónicos**
   - Comparador deslizable entre el encuadre 3D en vivo y los renders fotorrealistas por programa y atmósfera, con generador de prompts arquitectónicos.
4. **Pitch Mode**
   - Presentación guiada de 6 escenas con cámara animada, tarjetas de renders y reproducción automática.

## Deploy automático

Cada `git push` a la rama `main` ejecuta `.github/workflows/deploy.yml` y publica automáticamente en GitHub Pages.
