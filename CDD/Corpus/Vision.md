---
id: VIS
version: 3
gobierno: humano            # sólo cambia con una K3 decidida (I-6)
tipo: explicacion
aprobado: "mesa devolucion-0011 2026-12-18 versión: 3 sha256: 656269d020103a48d14ff4510dae6b6269399a7f86d19b9dc6d25d6e2832dcf0 delegacion: CDD/Testimonios/11-Respuestas.md"
procedencia: humano
rutas: []
---
# Visión del producto

> Sale del intake 1.4 de EncuestaMovilidadUrbana (§14). Cada frase cita la sección del intake de la que sale. La versión 3 saca Keycloak por la respuesta del PO de la ronda 11 ([`CDD/Testimonios/11-Respuestas.md`](../Testimonios/11-Respuestas.md)): «hay que corregir eso». Su firma K3 es la de la mesa, con esa delegación (línea `aprobado:` del encabezado).

## Índice

1. [Problema](#1-problema)
2. [Visión](#2-visión)
3. [Product Goal](#3-product-goal)
4. [Épicas](#4-épicas)
5. [Fuentes](#5-fuentes)

## 1. Problema

- El encuestador trabaja en la calle, muchas veces sin señal, y no puede perder ni demorar una respuesta (intake §2).
- Puede pasar meses sin acceso a nada y sincronizar al volver (intake §2).
- La coordinación quiere ver lo que llega durante la encuesta y publicar sin pasar planillas a mano (intake §2).
- El cuestionario puede cambiar en curso, y el encuestador tiene que pasar a la versión nueva sin dejar de encuestar (intake §2).
- Es un ejercicio académico sencillo, que no tiene que ser realista: sirve para demostrar UICascaron y para enseñarle al desarrollador que lo quiera usar (intake §2, §3).

## 2. Visión

Una encuesta de movilidad urbana que el encuestador toma con una app hecha con UICascaron, con o sin señal, y que llega sola al servidor cuando vuelve la conexión. La coordinación la sigue y publica por cortes desde un panel de control, y la ciudadanía consulta el último corte en un panel público, sin cuenta y sin que nadie sea reconocible (intake §3, §4).

- **Piezas:** la app de encuestas, el panel de control, el panel público y el servidor. El encuestador ingresa con usuario y clave contra la API del servidor, y la app se desbloquea con la seguridad del teléfono; OIDC con un emisor externo queda sólo como teoría (intake §4).
- **Tecnología:** la app, con UICascaron; los paneles, con .NET 10 y Blazor; el servidor, con .NET 10 y SQLite, que también atiende el ingreso; todo en Docker, detrás de un túnel (intake §8).
- **Restricciones:** simplicidad, y datos simulados con aviso visible (intake §6).
- **Lo que no es:** un servicio para una oficina real ni una herramienta para armar encuestas cualquiera. Quedan afuera las zonas o cuotas, exportar, varias encuestas para tomar a la vez, la publicación en vivo, las cifras cruzadas por localidad y el correo de la persona encuestada (intake §6).
- **Riesgo aceptado:** si el teléfono murió sin sincronizar, se pierde lo que no envió (intake §6).

## 3. Product Goal

Tras un ingreso con señal, toda encuesta tomada sin señal, aunque pasen meses, llega sola al servidor, sin que se pierda ni se duplique ninguna (intake §5).

Se mide con CE-1: 3.600 respuestas sembradas en el emulador, contadas exactas, sin que la app se cuelgue (intake §9).

## 4. Épicas

| Épica | Qué cubre | Criterio de éxito |
|---|---|---|
| [`REQ-EPI-Envio-Sin-Perdida`](Requisitos/REQ-EPI-Envio-Sin-Perdida.md) | El Product Goal: lo tomado sin señal llega solo, sin pérdida ni duplicado (intake §5) | CE-1 |
| [`REQ-EPI-Toma-Sin-Senal`](Requisitos/REQ-EPI-Toma-Sin-Senal.md) | La toma en la calle, con o sin señal; sólo el ingreso pide señal (intake §4) | — |
| [`REQ-EPI-Actualizacion-Sin-Reinstalar`](Requisitos/REQ-EPI-Actualizacion-Sin-Reinstalar.md) | El cuestionario nuevo llega sin reinstalar, con vuelta a la anterior (intake §5) | CE-2 |
| [`REQ-EPI-Version-Conservada`](Requisitos/REQ-EPI-Version-Conservada.md) | La encuesta empezada termina con su versión (intake §5) | CE-3 |
| [`REQ-EPI-Seguimiento-Y-Publicacion`](Requisitos/REQ-EPI-Seguimiento-Y-Publicacion.md) | El seguimiento, los cortes y la consulta pública, con el período activo (intake §4, §5) | CE-4, CE-7 |
| [`REQ-EPI-Datos-De-La-Persona`](Requisitos/REQ-EPI-Datos-De-La-Persona.md) | Los datos opcionales con consentimiento y los repetidos sin exponer el número (intake §4) | CE-5 |
| [`REQ-EPI-Administracion`](Requisitos/REQ-EPI-Administracion.md) | Las localidades y los encuestadores, y validar y ver las ediciones, desde el panel de control; lanzarlas es del equipo de UICascaron (intake §3, §4) | — |
| [`REQ-EPI-En-Internet`](Requisitos/REQ-EPI-En-Internet.md) | Las piezas web en internet, con lo mínimo expuesto (intake §4, §8) | CE-6 |

El orden de las cuatro primeras sigue las metas del intake: el Product Goal primero, y después la actualización sin reinstalar, la versión conservada y el seguimiento y la publicación (intake §5).

## 5. Fuentes

| Fuente | Dónde | Versión |
|---|---|---|
| Intake (documento normalizado) | [`CDD/Intake.md`](../Intake.md); su fase previa, en [`EncuestaMovilidadUrbana.Documentacion`](https://github.com/UICascaron-Framework/EncuestaMovilidadUrbana.Documentacion), privado | 1.2, aprobado por el PO el 2026-12-09, huella de firma `e70e74d99b41af78a42e1138df1aed4caed90bf1e6c33d3343642e886a92fb52`; testimonio en `PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/08-respuestas.md` del complementario. En `CDD/Intake.md` está la 1.3, la 1.2 migrada a IA.CDD 0.16.0 con lo privado en referencias, sin cambio de sentido (§15 del intake). Esta versión 3 sale de la 1.4, que saca Keycloak por la ronda 11 |
| Integrador, planteo y dictamen de la mesa | `PROMPTs/00-Fase-Previa/` del mismo repo | integrador 1.2, planteo 1.1, dictamen 1.1 |
| Norma | IA.CDD | 0.15.8 (`0aca7c4`), fijada en [`CDD/CDD.lock.md`](../CDD.lock.md) |
| Material de partida | La demo de [UICascaron](https://github.com/UICascaron-Framework/UICascaron), etiqueta `antes-del-corte` (`648ef6c`) | Inventario en [`ADR-0001`](Decisiones/ADR-0001-Reutilizacion-De-La-Demo.md) |
