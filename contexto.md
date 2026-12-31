# Contexto del Proyecto — ÓRBITA 100

## Resumen
Juego web interactivo basado en "Adivina el Número", desarrollado con HTML5, CSS3 y JavaScript puro (sin frameworks).

## Temática y Voz
- **Nombre:** ÓRBITA 100 (Rescate Espacial)
- **Premisa:** El jugador es un comandante que debe calibrar la frecuencia exacta (en MHz) para rescatar a la nave perdida Ares-IX.
- **Tono de voz:** Técnico-espacial, claro y motivador, con alertas de radar.

## Identidad Visual
- **Paleta:** Azul espacial profundo (`#040814`, `#0b1630`), dorado acento (`#f5c542`), cian radar (`#38bdf8`), verde rescate (`#22c55e`) y rojo alerta (`#ff5c7c`).
- **Tipografías:** `Orbitron` (títulos y lecturas numéricas) y `Space Grotesk` (textos e interfaz).
- **Diseño:** Tarjeta centrada con efecto glassmorphism y soporte responsive para móviles.

## Arquitectura de Archivos
- `index.html`: Interfaz principal, modal de comandante, selector de dificultad y radar.
- `styles.css`: Estilos visuales, animaciones del radar, pastillas de historial y tabla de ranking.
- `estilos.js`: Constantes de colores y configuración de dificultades (se carga antes de `script.js`).
- `script.js`: Lógica del juego, validaciones, DOM, eventos y guardado en `localStorage`.
- `ranking.html`: Bitácora de mejores puntajes persistente con filtros por dificultad.

## Mejoras Propias Implementadas
1. **Medidor / Radar visual reactivo:** Calcula el porcentaje de proximidad (`actualizarRadar`) y cambia color, brillo y barra de señal en tiempo real.
2. **Selector de dificultad:** Permite elegir entre Fácil (`1–50`, 8 intentos), Normal (`1–100`, 10 intentos) y Difícil (`1–200`, 12 intentos), guardando la dificultad en el ranking.