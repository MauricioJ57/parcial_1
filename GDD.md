# GDD simplificado

## Juego y experiencia

- Genero y situacion de juego: Prototipo 2D de demostracion de IA en vista cenital; una arena rectangular con cuatro puntos de patrulla.
- Rol del jugador: Controlar un personaje que se desplaza por la arena para entrar y salir del radio de deteccion del enemigo.
- Experiencia buscada: Quien juega observa de forma inmediata cuando el enemigo lo detecta (se detiene y cambia de color) y cuando deja de hacerlo (retoma la patrulla).

## Comportamiento a resolver

- Entidad: Enemigo de patrulla.
- Problema actual: El enemigo debe reaccionar a la proximidad del jugador sin perseguirlo, para demostrar la deteccion mediante una maquina de estados simple.
- Comportamiento esperado: Recorre cuatro waypoints en bucle; al entrar el jugador en el radio se detiene y cambia de color; al salir continua hacia el waypoint pendiente.

## Reglas

- Estados, condiciones o eventos relevantes: `PATRULLA` y `ALERTA`. Condicion de deteccion: distancia jugador-enemigo menor o igual al radio (150 px). Evento de llegada a waypoint.
- Accion del jugador o del entorno: El jugador se mueve con flechas o WASD y puede entrar o salir del radio.
- Resultado esperado: En `PATRULLA` el enemigo avanza al waypoint actual; en `ALERTA` se detiene y cambia de color; al salir vuelve a `PATRULLA` sin reiniciar el recorrido.
- Caso limite: El jugador comienza fuera del radio; si entra y permanece dentro, el enemigo queda detenido; al alcanzar el ultimo waypoint el indice vuelve al primero; entradas y salidas repetidas no reinician el recorrido.

## Limites

- Fuera de alcance: Persecucion, pathfinding, colision, dano, combate, multiples enemigos, sprites, animaciones y audio.
- Restricciones tecnicas: Phaser 4.2.1, JavaScript, Vite, formas geometricas generadas por codigo y ejecucion en navegador.
- Criterios de aceptacion: El enemigo recorre los cuatro waypoints; la deteccion se activa al entrar en el radio; el enemigo se detiene y cambia de color; al salir retoma el waypoint pendiente; `npm install` y `npm run dev` funcionan.
