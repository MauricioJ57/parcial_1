# Plan de intervencion

## Objetivo del plan

Implementar un prototipo minimo y verificable de IA de enemigos con Phaser 4.2.1: patrulla por cuatro waypoints y deteccion del jugador por radio, sin persecucion ni combate. El plan cubre solo el codigo jugable y la documentacion acordada, sin ampliar el alcance.

## Cambios propuestos

| Paso | Cambio minimo | Archivos previstos | Verificacion | Riesgo | Condicion de detencion |
|---:|---|---|---|---|---|
| 1 | Crear esqueleto Phaser/Vite e ignorados de Node | `package.json`, `index.html`, `.gitignore` | `node --check`, `npm.cmd install`, `npm.cmd ls phaser vite` | Version de Phaser no disponible o incompatible | La instalacion falla o la version no coincide con 4.2.1 |
| 2 | Jugador con movimiento por flechas y WASD | `src/entities/Player.js` | `node --check` y prueba manual de controles | Entrada de teclado no registrada | El jugador no responde a los controles |
| 3 | Separar la logica de IA en un modulo puro | `src/ai/enemyState.js` | `node --check` y revision de funciones | Transiciones o avance incorrectos | Una transicion produce un estado invalido |
| 4 | Enemigo con waypoints, radio visible y estados | `src/entities/Enemy.js` | `node --check` y prueba manual de deteccion | El enemigo se sale del recorrido o no cambia de estado | El comportamiento observado contradice el GDD |
| 5 | Componer la escena y el arranque del juego | `src/scenes/GameScene.js`, `src/main.js` | `node --check` y `npm.cmd run dev` (usuario) | Error de API de Phaser en consola | Hay errores en consola sin causa comprendida |
| 6 | Documentar datos y diseno del proyecto | `README.md`, `GDD.md` | Revision de contenido; sin `[PENDIENTE]` injustificados | Declarar datos o evidencia no verificados | Falta un dato que no puede confirmarse |
| 7 | Validar y registrar evidencia | `docs/evidencia-pruebas.md`, `docs/informe-final.md` | `npm.cmd run build` (usuario), captura o registro | La validacion falla o no es reproducible | El build o la prueba fallan sin causa comprendida |

Estado actual: pasos 1 a 6 implementados; el paso 7 queda pendiente de la validacion del estudiante en navegador y del registro de evidencia.

## Orden de implementacion

Primero se prepara el esqueleto y se confirma la version instalada. Luego se implementa el jugador, porque permite probar la entrada antes de agregar la IA. Despues se aisla la logica de estados en un modulo puro para revisarla sin depender de Phaser. Con esa base se construye el enemigo y, por ultimo, la escena que integra ambos. Solo cuando el codigo esta completo se documenta y se valida, para que la evidencia corresponda a los archivos reales.

## Fuera de alcance

- Persecucion, pathfinding y navegacion por tilemap.
- Colision, dano, combate y condiciones de victoria o derrota.
- Multiples enemigos.
- Sprites, animaciones, audio y assets externos.
- Ejecutar `npm run dev` o `npm run build` por parte del agente.
- Commits, publicacion o subida de cambios.
- Modificar documentos de `docs/` no autorizados en la solicitud vigente.
