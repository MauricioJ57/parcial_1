# Auditoria del repositorio

## Objetivo

Registrar hechos verificables sobre la estructura, arquitectura y validacion del proyecto antes de proponer cambios.

## Rutas y simbolos relevantes

| Ruta o simbolo | Rol observado | Evidencia |
|---|---|---|
| `package.json` | Declara Phaser 4.2.1, Vite y los scripts `dev`, `build` y `preview`. | Revision del archivo; `npm.cmd ls phaser vite --depth=0` |
| `index.html` | Punto de entrada; monta `#game` y carga `/src/main.js`. | Revision del archivo |
| `src/main.js` | Crea `Phaser.Game` con `GameScene`, 800x600 y escala FIT. | Revision del archivo; `node --check` |
| `src/scenes/GameScene.js` | Define `WAYPOINTS`, crea jugador y enemigo, registra controles y llama a `update`. | Revision del archivo; simbolos `create`, `update`, `drawWaypointPath` |
| `src/entities/Player.js` | Clase `Player`; movimiento con flechas/WASD, velocidad 220 y limites de pantalla. | Revision del archivo; `node --check` |
| `src/entities/Enemy.js` | Clase `Enemy`; patrulla, radio de deteccion y cambio de color mediante `setMode`. | Revision del archivo; simbolos `update`, `setMode` |
| `src/ai/enemyState.js` | Modulo puro con `ENEMY_MODE`, `distanceBetween`, `modeForDistance`, `advanceToward` y `nextWaypointIndex`. | Revision del archivo; `node --check` |
| `.gitignore` | Excluye `node_modules/`, `dist/`, `.vite/`, `.env` y caches de npm. | Revision del archivo |
| `README.md` | Datos del proyecto, requisitos, comandos, controles y creditos. | Revision del archivo |
| `GDD.md` | Diseno del comportamiento, reglas, limites y criterios de aceptacion. | Revision del archivo |
| `docs/plan.md` | Pasos, verificaciones, riesgos y condiciones de detencion. | Revision del archivo |
| `docs/matriz-permisos.md` | Permisos vigentes y condiciones de detencion. | Revision del archivo |

## Flujo observado

1. `GameScene.create` dibuja el recorrido, crea `Player` y `Enemy`, registra las teclas de flechas y WASD y muestra el texto de controles.
2. En cada frame, Phaser invoca `GameScene.update`, que actualiza primero al jugador y luego al enemigo.
3. `Player.update` convierte la entrada en un vector normalizado, aplica la velocidad de 220 px/s y limita la posicion a los bordes de la escena.
4. `Enemy.update` calcula la distancia entre enemigo y jugador con `distanceBetween` y obtiene el modo con `modeForDistance` (radio de 150 px).
5. Si el modo cambia, `setMode` actualiza el color del rectangulo y del circulo de deteccion. En `PATRULLA` el enemigo avanza con `advanceToward` hacia el waypoint actual; en `ALERTA` se detiene.
6. Al llegar a un waypoint, `nextWaypointIndex` avanza el indice de forma circular. El circulo de deteccion se reposiciona sobre el enemigo en cada frame.

No hay fisica, colision, dano, persecucion ni multiples enemigos. El comportamiento observable se limita a patrulla, deteccion, parada y cambio de color.

## Pruebas y comandos disponibles

| Comando o prueba | Que verifica | Resultado inicial |
|---|---|---|
| `npm.cmd install` | Instala las dependencias declaradas. | 9 paquetes agregados; 0 vulnerabilidades |
| `npm.cmd ls phaser vite --depth=0` | Versiones instaladas. | `phaser@4.2.1`, `vite@6.4.6` |
| `node --check src/main.js` y demas archivos de `src/` | Sintaxis de los modulos. | Sin errores en los cinco archivos revisados |
| `npm.cmd run dev` | Ejecucion en navegador con Vite. | No ejecutado: reservado al estudiante |
| `npm.cmd run build` | Compilacion de produccion. | No ejecutado: reservado al estudiante |
| Prueba manual de deteccion | Entrada y salida del radio, parada y cambio de color. | Pendiente de validacion en navegador |

## Hechos, supuestos y preguntas abiertas

- Hechos comprobados: el proyecto usa Phaser 4.2.1 y Vite 6.4.6; el codigo implementa patrulla por cuatro waypoints, deteccion por radio de 150 px, parada y cambio de color; la sintaxis de los modulos es valida; `README.md`, `GDD.md`, `docs/plan.md` y `docs/matriz-permisos.md` estan completados; no se realizaron commits ni push por parte del agente.
- Supuestos por verificar: que la API de Phaser 4.2.1 funcione en navegador sin errores; que la deteccion y el retorno a patrulla se comporten como describe el GDD; que el build de Vite complete sin advertencias relevantes.
- Preguntas para consultar: cual es la comision de la materia; cual sera el enlace de entrega o demostracion; si la catedra exige pruebas automatizadas ademas de la validacion manual.
