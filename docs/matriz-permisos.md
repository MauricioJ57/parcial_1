# Matriz de permisos

Esta matriz refleja las autorizaciones vigentes. Una accion no declarada se considera prohibida hasta consultar.

| Accion | Estado | Alcance o justificacion |
|---|---|---|
| Leer archivos del proyecto | Permitida | Auditoria y revision de `README.md`, `GDD.md`, `docs/` y `src/`. |
| Buscar rutas y simbolos | Permitida | Localizar archivos, funciones y referencias dentro del repositorio. |
| Editar archivos previstos | Permitida | Solo archivos incluidos en el alcance aprobado de cada solicitud. |
| Ejecutar scripts documentados | Permitida (limitada) | Solo `npm install`. `npm run dev` y `npm run build` quedan a cargo del estudiante. |
| Instalar dependencias | Permitida (limitada) | Solo mediante `npm install` con las versiones declaradas en `package.json`. |
| Usar red | Permitida (limitada) | Solo para `npm install`; no se descargan assets ni otros recursos. |
| Publicar o subir cambios | Prohibida | No se solicito commit, push ni publicacion. |
| Acceder a secretos o credenciales | Prohibida | No corresponde al trabajo. |

## Condiciones de detencion

- Se solicita una accion fuera del alcance aprobado o no declarada en esta matriz.
- Se requiere instalar dependencias con un comando distinto de `npm install` o usar red para otro fin.
- La version de Phaser no coincide con 4.2.1 o la instalacion falla.
- El comportamiento observado contradice el GDD o una transicion de estado resulta invalida.
- `npm run dev` o `npm run build` fallan sin causa comprendida.
- Aparecen cambios ajenos, conflictos en el repositorio o archivos inesperados.
- Se necesita un dato, enlace o credencial que no fue aportado por el estudiante.
- Se pretende modificar documentos de `docs/` fuera de los autorizados en la solicitud vigente.
