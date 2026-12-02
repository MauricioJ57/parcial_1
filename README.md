# IA Enemigos

Prototipo academico de IA de enemigos con patrulla por waypoints y deteccion por radio, desarrollado con Phaser 4.2.1 y Vite.

## Datos del proyecto

- Estudiante: Jacki Mauricio
- Materia, comision y anio: Programacion de IA y Patrones de Comportamiento - Licenciatura en Produccion de Videojuegos y Entretenimiento Digital - 2026 (comision: [PENDIENTE])
- Nombre del proyecto: IA Enemigos (provisional)
- Motor y version: Phaser 4.2.1
- Estado: Prototipo en desarrollo; patrulla y deteccion implementadas, pendiente de validacion en navegador

## Descripcion

Prototipo 2D en vista cenital. El jugador se mueve por una arena rectangular y el enemigo recorre cuatro waypoints en bucle. Cuando el jugador entra en el radio de deteccion, el enemigo se detiene y cambia de color; cuando el jugador sale, retoma la patrulla hacia el waypoint pendiente. No hay persecucion, dano ni colision.

## Requisitos y ejecucion

- Node.js 22.14.0 (verificado)
- npm 10.9.2 (verificado)
- Dependencias: Phaser 4.2.1 y Vite 6.4.6

Pasos para ejecutar:

1. Instalar dependencias: `npm install`
2. Iniciar el servidor de desarrollo: `npm run dev`
3. Abrir la URL que muestra Vite (por defecto `http://localhost:5173`)

Otros comandos:

- Compilar: `npm run build`
- Previsualizar la compilacion: `npm run preview`

Nota: en PowerShell con la politica de ejecucion restringida, usar `npm.cmd` en lugar de `npm` (por ejemplo, `npm.cmd run dev`).

## Controles

- Flechas o WASD: mover al jugador.
- Objetivo: entrar y salir del circulo de deteccion para observar el cambio de estado del enemigo.

## Creditos

- Phaser 4.2.1 - licencia MIT (https://phaser.io)
- Vite 6.4.6 - licencia MIT (https://vite.dev)
- Formas geometricas generadas por codigo; no se usan assets externos.

## Entrega o demostracion

[PENDIENTE: agregar enlace a compilacion, video o publicacion cuando corresponda.]
