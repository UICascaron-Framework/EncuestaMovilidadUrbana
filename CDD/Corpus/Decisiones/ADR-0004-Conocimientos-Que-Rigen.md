---
id: ADR-0004
version: 2
gobierno: humano             # material: humano; aditiva y reversible: parcela
estado: aceptado             # K1: la juzgó la mesa del Arranque; el PO no la objetó (devolución 0002, 2026-12-10 16:23)
rutas: []
---
# ADR-0004 · Conocimientos que rigen

## Índice

1. [Contexto](#1-contexto)
2. [Opciones](#2-opciones)
3. [Decisión](#3-decisión)
4. [Consecuencias](#4-consecuencias)

## 1. Contexto

El intake dice que el estilo de los paneles está en los conocimientos de la casa (INT §4, «Forma de construir»). El plan de creación de UICascaron, en §6.8, dice cuáles cita cada pieza. Lo decidió una mesa de diseño el 2026-12-03, y el PO pidió replicar el estilo de los paneles a través de esos conocimientos. Además pide `requiere_maqueta: true`. Este ADR los adopta y los declara en el lock, condición por condición.

## 2. Opciones

1. **Declarar en el lock los del catálogo de IA.CDD que cargan y, en `consulta:`, los de IA.Knowledge.Base cuya condición se puede cumplir** (reversible: se retira uno con otro ADR).
2. **Importar todos al complementario.** Duplica texto que no cambia y obliga a mantener las copias.

## 3. Decisión

Opción 1, propuesta por el conductor del Arranque (K1). La juzgó la mesa del Arranque el 2026-12-10, con revisor, mesa y refutador: pidió citar literal cada condición y evaluarla por partes, ya aplicado. El PO no la objetó (devolución 0002, 2026-12-10 16:23): queda aceptada.

Las versiones son de IA.CDD `0aca7c4` y de IA.Knowledge.Base `9dbc42f`.

| Conocimiento | Dónde | Versión y herencia | Condición de carga, literal | Cómo se cumple |
|---|---|---|---|---|
| `Estilo-Web` | catálogo de IA.CDD; `estilo:` | 0.4.0; hereda de `Template-HTML-Panel-De-Control` 2.0 | «el lock declara `estilo: Estilo-Web` (producto con maqueta o panel web)» | El lock lo declara; hay maqueta y panel web |
| `Panel-Estructura` | catálogo de IA.CDD; `conocimientos:` | 0.1.0; hereda de `Estilo-Web`, que carga | «el producto tiene un panel de administración con ingreso por cuenta (no alcanza con tener maqueta), o el lock declara este conocimiento en conocimientos:» | El panel de control tiene ingreso por cuenta (intake §3; ADR-0005) |
| `Plantilla-Maqueta-HTML` | catálogo de IA.CDD; `conocimientos:` | 0.1.0 | «el lock dice requiere_maqueta: true» | El lock lo dice |
| `Template-HTML-Sistema-De-Diseno-V2` | `consulta:` | 3.2; hereda de `Template-HTML-SDD-Default` | «cuando la tarea es construir, derivar o revisar una maqueta o una pantalla que el producto declara sobre un sistema de diseño distribuido como paquete de assets estáticos con esta forma: tokens en `:root`, tema por `data-theme` en `<html>`, BEM sin prefijo y motor de modales propio» | Se cumple al construir la maqueta y las pantallas del panel **si** la hoja del panel se declara con esa forma. Lo fija la guía de estilo de UICascaron, con sus tokens compartidos (plan §6.8), antes de la maqueta. Si no la tiene, no carga, y tampoco los dos de abajo. Su padre no hace falta: la condición no pide cargarlo |
| `Template-HTML-Panel-De-Control` | `consulta:` | 4.0; hereda de `Template-HTML-Sistema-De-Diseno-V2` | «cuando la tarea es construir, derivar o revisar una maqueta o una pantalla de un panel de administración con la unidad de trabajo en la ruta, sobre un sistema de diseño de la forma de `Template-HTML-Sistema-De-Diseno-V2`, después de cargar ese padre» | Maqueta y pantallas del panel; cada ABM con su ruta propia bajo `/control/` (DT §2.6.1); el padre, por la fila anterior |
| `Template-HTML-Panel-De-Control-Recorridos` | `consulta:` | 3.1; hereda de `Template-HTML-Panel-De-Control` | «cuando la tarea toca la navegación, un recorrido, los acuses o la guarda de una acción irreversible de una pantalla del panel, después de cargar `Template-HTML-Panel-De-Control`» | Navegación y bajas del panel, con la fila anterior cargada |
| `Juicio-De-Interfaces-En-Navegador-Real` | `consulta:` | 1.0 | «al despachar, ejecutar, revisar o cerrar trabajo sobre una interfaz de persona; al firmar una mesa de interfaz; al declarar corregido un defecto de interfaz» | Paneles, app y maqueta |
| `Red-Movil-Problematica` | `consulta:` | 2.0 | «antes de poner una falla de red en un emulador, de diseñar una prueba de resiliencia de red de una app móvil o de escribir una especialización de una falla» | Las pruebas de CE-1 sin señal (intake §9) |

**Cómo conviven `Estilo-Web` y `Template-HTML-Panel-De-Control` 4.0.** El plan dice que la 4.0 «manda en la anatomía» (§6.8). Acá se sigue **sólo donde no contradice a `Estilo-Web`**: los menús, las columnas visibles y la anatomía del ABM. Cada contradicción que aparezca al construir la maqueta va con su ficha `Knowledge-Excepcion-A-Un-Conocimiento`, escrita antes de mostrarla y con su camino provisorio mientras el PO decide. El PO la decide a más tardar junto con la maqueta. Ya se conoce una: el alta y la edición cortas van en un diálogo modal, como en el panel de referencia que pidió el PO, y no en el cajón lateral de `Estilo-Web` (plan §6.8).

### Conocimientos que no cargan

- `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2` (3.0) y `Template-Blazor-Interactive-Server-Panel-De-Control` (4.0), que el plan cita (§6.8). La condición del primero termina en «después de cargar el padre», y su padre es `Template-Blazor-Interactive-Server-SDD-Default`. El plan dice «No citar … los `SDD-Default`». Con el padre sin cargar, el primero no carga. La condición del segundo pide «después de cargar `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2`», así que tampoco carga. El choque es entre el plan y la herencia de la base, y se declara: si se quiere que rijan, hay que declarar el padre, y eso cambia lo que decidió la mesa de diseño. Va como aviso al dueño del plan y no se resuelve acá.
- `Stack-DotNet-Capas` (IA.CDD 0.2.0). Condición: «el principal es .NET con `Domain/` y `Application/` (con o sin `Infrastructure/`)». No se cumple porque el principal todavía no tiene código. Carga sola en cuanto la primera parcela cree esas carpetas.
- `App-Hibrida-OTA-Offline-First`, de UICascaron. No está en el catálogo de IA.CDD, ni en el complementario, ni en IA.Knowledge.Base, así que no rige por sí solo. El plan pide importarlo al `Conocimiento/` del complementario (§6.3). Se importa antes de la primera parcela que toque el envío o la actualización (DEC-003).

## 4. Consecuencias

- El lock declara `estilo: Estilo-Web`, los dos de `conocimientos:` y los cinco de `consulta:`.
- La maqueta, paso 11 del orquestador 01, se sirve y se captura con `Plantilla-Maqueta-HTML`.
