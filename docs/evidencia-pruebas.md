# Evidencia de pruebas

Relaciona cada criterio de aceptacion con una prueba o secuencia manual que otra persona pueda repetir.

| Criterio | Version validada | Metodo o comando | Pasos | Resultado esperado | Resultado observado | Evidencia |
|---|---|---|---|---|---|---|
| Dependencias instaladas y versiones correctas | 2026-12-02 / sin commit | `npm.cmd install` y `npm.cmd ls phaser vite --depth=0` | Ejecutar ambos comandos en la raiz del repositorio | Instalacion sin errores y versiones Phaser 4.2.1 y Vite 6.4.6 | 9 paquetes agregados, 0 vulnerabilidades; `phaser@4.2.1` y `vite@6.4.6` | Salida de terminal de ambos comandos |
| Sintaxis valida de los modulos | 2026-12-02 / sin commit | `node --check` sobre `src/main.js`, `src/scenes/GameScene.js`, `src/entities/Player.js`, `src/entities/Enemy.js` y `src/ai/enemyState.js` | Ejecutar `node --check` en cada archivo | Sin errores de sintaxis | Sin errores; los comandos no emitieron salida | Salida vacia de `node --check` |
| Recorrido por los cuatro waypoints | Pendiente | `npm.cmd run dev` | Abrir la URL de Vite y observar al enemigo durante un ciclo completo | El enemigo recorre los cuatro waypoints en bucle sin salir del recorrido | Pendiente de validacion en navegador | Pendiente: captura o video |
| Deteccion al entrar en el radio | Pendiente | `npm.cmd run dev` | Mover al jugador con flechas o WASD hasta entrar en el circulo del enemigo | El enemigo se detiene y cambia de color | Pendiente de validacion en navegador | Pendiente: captura o video |
| Retorno a patrulla al salir del radio | Pendiente | `npm.cmd run dev` | Salir del circulo de deteccion y observar el movimiento | El enemigo vuelve a `PATRULLA` y continua al waypoint pendiente | Pendiente de validacion en navegador | Pendiente: captura o video |
| Permanencia dentro del radio | Pendiente | `npm.cmd run dev` | Entrar en el radio y permanecer dentro varios segundos | El enemigo permanece detenido y en color de alerta | Pendiente de validacion en navegador | Pendiente: captura o video |
| Ultimo waypoint y reinicio del recorrido | Pendiente | `npm.cmd run dev` | Observar al enemigo hasta completar la vuelta | El indice vuelve al primer waypoint sin salir del recorrido | Pendiente de validacion en navegador | Pendiente: captura o video |
| Error por waypoints insuficientes | 2026-12-02 / sin commit | Revision de `src/entities/Enemy.js` | Inspeccionar el constructor de `Enemy` | Lanzar un error si se reciben menos de dos waypoints | El constructor lanza `Error: El enemigo necesita al menos dos waypoints.` | Codigo fuente del constructor |
| Compilacion de produccion | Pendiente | `npm.cmd run build` | Ejecutar el comando en la raiz | Compilacion sin errores | Pendiente: reservado al estudiante | Pendiente: salida de terminal |

## Fallos y limites pendientes

- Reproduccion: no se ejecutaron `npm run dev` ni `npm run build`; no existen capturas ni registros de navegador.
- Impacto: el comportamiento visual y la compilacion no pueden confirmarse todavia; el caso "jugador dentro del radio al iniciar" no es reproducible con el spawn actual sin modificar la posicion inicial.
- Decision: pospuesto. El estudiante debe ejecutar `npm.cmd run dev` y `npm.cmd run build`, y aportar captura, video o salida de terminal para cerrar la evidencia.
