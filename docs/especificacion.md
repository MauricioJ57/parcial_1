# Especificacion

## Problema

El prototipo necesita demostrar de forma visible una IA de enemigo sencilla: patrulla por waypoints y deteccion del jugador por proximidad, sin persecucion ni combate. La necesidad es academica y esta dirigida a quien evalua el comportamiento observable del enemigo.

## Resultado esperado

El enemigo recorre cuatro waypoints en bucle. Cuando el jugador entra en el radio de deteccion, el enemigo se detiene y cambia de color; cuando el jugador sale, retoma la patrulla hacia el waypoint pendiente. El radio se muestra como un circulo centrado en el enemigo.

## Alcance

- Incluye: `package.json`, `index.html`, `.gitignore`, `src/main.js`, `src/scenes/GameScene.js`, `src/entities/Player.js`, `src/entities/Enemy.js` y `src/ai/enemyState.js`; jugador con flechas/WASD, cuatro waypoints, radio de 150 px, estados `PATRULLA` y `ALERTA`, y HUD con controles.
- No incluye: persecucion, pathfinding, tilemap, colision, dano, combate, multiples enemigos, sprites, animaciones, audio, assets externos, commit, push ni publicacion.

## Restricciones

- Tecnicas: Phaser 4.2.1, JavaScript, Vite 6.4.6, formas geometricas generadas por codigo y ejecucion en navegador.
- Operativas: el agente solo puede ejecutar `npm install`; `npm run dev` y `npm run build` quedan a cargo del estudiante. No se permiten commits, push, publicacion ni acceso a secretos.
- De calidad: sintaxis valida con `node --check`; validacion manual del recorrido, la deteccion y el retorno a patrulla; sin errores en consola durante la ejecucion.

## Casos y criterios de aceptacion

| Caso | Dado | Cuando | Entonces | Evidencia |
|---|---|---|---|---|
| Camino principal: entrada | El enemigo patrulla y el jugador esta fuera del radio | El jugador entra en el radio de 150 px | El enemigo se detiene y cambia de color | `Enemy.update` y `setMode`; prueba manual pendiente |
| Camino principal: salida | El enemigo esta en `ALERTA` | El jugador sale del radio | El enemigo vuelve a `PATRULLA` y continua al waypoint pendiente | `modeForDistance` y `currentIndex`; prueba manual pendiente |
| Caso limite: inicio dentro | El jugador comienza dentro del radio | Se actualiza el primer frame | El enemigo permanece detenido en `ALERTA` hasta que el jugador salga | Logica de `modeForDistance`; prueba manual pendiente |
| Caso limite: ultimo waypoint | El enemigo alcanza el cuarto waypoint | Completa el tramo | El indice vuelve al primer waypoint sin salir del recorrido | `nextWaypointIndex`; revision del codigo |
| Error: waypoints insuficientes | Se intenta crear un enemigo con menos de dos waypoints | Se instancia `Enemy` | Se lanza `Error: El enemigo necesita al menos dos waypoints.` | `src/entities/Enemy.js` |

## Invariantes

- El estado del enemigo solo puede ser `PATRULLA` o `ALERTA`.
- El radio de deteccion se mantiene en 150 px.
- El enemigo solo se desplaza en `PATRULLA` y siempre hacia el waypoint actual.
- El indice de waypoints permanece dentro del rango y vuelve al primero al superar el ultimo.
- No existe persecucion, colision, dano ni combate.

## Preguntas abiertas

- Cual es la comision de la materia.
- Cual sera el enlace de entrega o demostracion.
- Si la catedra requiere pruebas automatizadas ademas de la validacion manual.
- Si el resultado de `npm run dev` y `npm run build` confirma el comportamiento descrito.
