---
id: ADR-0004
version: 3
gobierno: humano             # material: humano; aditiva y reversible: parcela
estado: aceptado             # v2 aceptada (K1 de la mesa del Arranque; el PO no la objetó, devolución 0002, 2026-12-10 16:23); la v3 la juzgó un auditor (2026-12-11) y la aprobó el PO (K3, I-6, 2026-12-12; ronda 12)
decisiones:
  - {id: D1, tema: K3 del PO sobre la versión 3 (I-6), clase: K3, sobre: ADR-0004, decide: PO de EncuestaMovilidadUrbana 2026-12-12 aprobada}
rutas: []
---
# ADR-0004 · Conocimientos que rigen

## Índice

1. [Contexto](#1-contexto)
2. [Opciones](#2-opciones)
3. [Decisión](#3-decisión)
4. [Consecuencias](#4-consecuencias)

## 1. Contexto

El intake dice que el estilo de los paneles está en los conocimientos de la casa (INT §4, «Forma de construir»). El plan de creación de UICascaron, en §6.8, dice cuáles cita cada pieza. Lo decidió una mesa de diseño el 2026-12-03, y el PO pidió replicar el estilo de los paneles a través de esos conocimientos. Además pide `requiere_maqueta: true`. Este ADR los adopta y los declara en el lock, condición por condición. Desde la versión 1.6 del plan (2026-12-11), §6.8 cita además `Template-Blazor-Interactive-Server-SDD-Default`, sólo como padre de los dos `Template-Blazor-*` de los paneles; la versión 3 de este ADR lo recoge.

## 2. Opciones

1. **Declarar en el lock los del catálogo de IA.CDD que cargan y, en `consulta:`, los de IA.Knowledge.Base cuya condición se puede cumplir** (reversible: se retira uno con otro ADR).
2. **Importar todos al complementario.** Duplica texto que no cambia y obliga a mantener las copias.

## 3. Decisión

Opción 1, propuesta por el conductor del Arranque (K1). La juzgó la mesa del Arranque el 2026-12-10, con revisor, mesa y refutador: pidió citar literal cada condición y evaluarla por partes, ya aplicado. El PO no la objetó (devolución 0002, 2026-12-10 16:23): queda aceptada.

**Versión 3 (2026-12-11).** Suma a `consulta:` el padre de Blazor y los dos `Template-Blazor-*` que el plan cita para los paneles: desde la 1.6, el plan cita el padre (§6.8). El plan lo decidió con aviso y vencimiento (2026-12-11 10:00), sin objeción. Es aditiva y reversible, dentro de lo aprobado. La juzgó un auditor distinto del productor; su informe, con las citas, va en el PR que la sube. Como este ADR es de `gobierno: humano`, la v3 cambia sólo con una K3 del PO sobre ADR-0004 (I-6): queda en `propuesto` hasta entonces, y va con el lote de la primera Review. Hasta esa decisión rige lo que la v2 aceptó. **La K3 del PO está dada:** el 2026-12-12 a las 17:21 aprobó la versión 3 («de mi parte ambos estan aprobados»; testimonio en [`CDD/Testimonios/12-Respuestas.md`](../../Testimonios/12-Respuestas.md), original literal en `REF-0018`, sha256 `789f0d11c8e38871e29536cd70fc7c0bc66cf6568a0cb0112706140c02ccc0f9`).

Las versiones son de IA.CDD `0aca7c4` y de IA.Knowledge.Base `9dbc42f`.

| Conocimiento | Dónde | Versión y herencia | Condición de carga, literal | Cómo se cumple |
|---|---|---|---|---|
| `Estilo-Web` | catálogo de IA.CDD; `estilo:` | 0.4.0; hereda de `Template-HTML-Panel-De-Control` 2.0 | «el lock declara `estilo: Estilo-Web` (producto con maqueta o panel web)» | El lock lo declara; hay maqueta y panel web |
| `Panel-Estructura` | catálogo de IA.CDD; `conocimientos:` | 0.1.0; hereda de `Estilo-Web`, que carga | «el producto tiene un panel de administración con ingreso por cuenta (no alcanza con tener maqueta), o el lock declara este conocimiento en conocimientos:» | El panel de control tiene ingreso por cuenta (intake §3; ADR-0005) |
| `Plantilla-Maqueta-HTML` | catálogo de IA.CDD; `conocimientos:` | 0.1.0 | «el lock dice requiere_maqueta: true» | El lock lo dice |
| `Template-HTML-Sistema-De-Diseno-V2` | `consulta:` | 3.2; hereda de `Template-HTML-SDD-Default` | «cuando la tarea es construir, derivar o revisar una maqueta o una pantalla que el producto declara sobre un sistema de diseño distribuido como paquete de assets estáticos con esta forma: tokens en `:root`, tema por `data-theme` en `<html>`, BEM sin prefijo y motor de modales propio» | Se cumple al construir la maqueta y las pantallas del panel **si** la hoja del panel se declara con esa forma. Lo fija la guía de estilo de UICascaron, con sus tokens compartidos (plan §6.8), antes de la maqueta. Si no la tiene, no carga, y tampoco los dos `Template-HTML-Panel-De-Control*` ni los dos `Template-Blazor-*` que piden esa forma o ese panel. Su padre no hace falta: la condición no pide cargarlo |
| `Template-HTML-Panel-De-Control` | `consulta:` | 4.0; hereda de `Template-HTML-Sistema-De-Diseno-V2` | «cuando la tarea es construir, derivar o revisar una maqueta o una pantalla de un panel de administración con la unidad de trabajo en la ruta, sobre un sistema de diseño de la forma de `Template-HTML-Sistema-De-Diseno-V2`, después de cargar ese padre» | Maqueta y pantallas del panel; cada ABM con su ruta propia bajo `/control/` (DT §2.6.1); el padre, por la fila anterior |
| `Template-HTML-Panel-De-Control-Recorridos` | `consulta:` | 3.1; hereda de `Template-HTML-Panel-De-Control` | «cuando la tarea toca la navegación, un recorrido, los acuses o la guarda de una acción irreversible de una pantalla del panel, después de cargar `Template-HTML-Panel-De-Control`» | Navegación y bajas del panel, con la fila anterior cargada |
| `Template-Blazor-Interactive-Server-SDD-Default` | `consulta:`, sólo como padre de los dos de abajo (plan §6.8) | 2.0; hereda de `Template-HTML-SDD-Default` | «cuando la tarea es diseñar, construir o revisar la interfaz de un proyecto de código web monolítico sobre stack .NET con Blazor Web App en render mode Interactive Server, sin librería de componentes de terceros» | Panel de control, **si** se hace como Blazor Web App en render Interactive Server, en un solo proyecto con su servidor y sin librería de componentes de terceros. El intake fija «.NET 10 con Blazor» (ADR-0003), no el render ni cómo se despliega el panel con el servidor; la idea propone Interactive Server, como el ejemplo base. Si no se cumple, no carga, y tampoco los dos de abajo. Se consulta sólo como padre: si los dos de abajo no cargan, éste no se consulta solo (plan §6.8). El panel público, estático y sin sesión, no lo cumple si va en un proyecto aparte; si comparte el proyecto del de control, sus páginas son las anónimas estáticas que ya prevé `Template-Blazor-Interactive-Server-Panel-De-Control`. No se decide acá. Su padre no hace falta: la condición no pide cargarlo |
| `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2` | `consulta:`; el plan toma sólo §2.2, §3.1 y §3.6 (§6.8) | 3.0; hereda de `Template-Blazor-Interactive-Server-SDD-Default` | «al diseñar, construir o revisar la interfaz de una aplicación web monolítica —interfaz y servidor en un mismo proyecto que se despliega entero— sobre .NET con render `InteractiveServer` que adopte el sistema de diseño V2 (`Template-HTML-Sistema-De-Diseno-V2`) y bibliotecas de componentes compartidos, después de cargar el padre; se carga por las secciones del «Mapa de carga» de §0» | Panel de control, con lo de la fila anterior, **si** además la hoja del panel tiene la forma de `Template-HTML-Sistema-De-Diseno-V2` (su fila) y el panel usa bibliotecas de componentes compartidos. El padre, por la fila anterior. Se lee por las secciones de su «Mapa de carga» (§0), y ahí choca con el plan (ver abajo) |
| `Template-Blazor-Interactive-Server-Panel-De-Control` | `consulta:` | 4.0; hereda de `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2` | «al construir, revisar o probar una página o un ABM de un panel de administración en .NET Blazor con render `InteractiveServer`, servido por el mismo host que su API, cuando el producto adopta como sistema el panel de `Template-HTML-Panel-De-Control`; después de cargar `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2` y `Template-HTML-Panel-De-Control`; se carga por las secciones del «Mapa de carga» de §0» | Páginas y ABM del panel de control, **si** usa render Interactive Server y lo sirve el mismo host que su API. El panel de `Template-HTML-Panel-De-Control` lo adopta este ADR (su fila). Con la fila anterior y la de `Template-HTML-Panel-De-Control` cargadas. Se lee por las secciones de su «Mapa de carga» (§0); su «padre §3.5» vive en `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2-Componentes` |
| `Juicio-De-Interfaces-En-Navegador-Real` | `consulta:` | 1.0 | «al despachar, ejecutar, revisar o cerrar trabajo sobre una interfaz de persona; al firmar una mesa de interfaz; al declarar corregido un defecto de interfaz» | Paneles, app y maqueta |
| `Red-Movil-Problematica` | `consulta:` | 2.0 | «antes de poner una falla de red en un emulador, de diseñar una prueba de resiliencia de red de una app móvil o de escribir una especialización de una falla» | Las pruebas de CE-1 sin señal (intake §9) |

**Cómo conviven `Estilo-Web` y `Template-HTML-Panel-De-Control` 4.0.** El plan dice que la 4.0 «manda en la anatomía» (§6.8). Acá se sigue **sólo donde no contradice a `Estilo-Web`**: los menús, las columnas visibles y la anatomía del ABM. Cada contradicción que aparezca al construir la maqueta va con su ficha `Knowledge-Excepcion-A-Un-Conocimiento`, escrita antes de mostrarla y con su camino provisorio mientras el PO decide. El PO la decide a más tardar junto con la maqueta. Ya se conoce una: el alta y la edición cortas van en un diálogo modal, como en el panel de referencia que pidió el PO, y no en el cajón lateral de `Estilo-Web` (plan §6.8).

**El recorte del plan y el «Mapa de carga» de los dos `Template-Blazor-*`.** El plan toma del de diseño sólo §2.2, §3.1 y §3.6, y pone `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2-Componentes` en «No citar» (§6.8). El «Mapa de carga» de ese conocimiento manda, para «Escribir una página de listado», a «§3.1 a §3.4, §5.4; los contratos de paginador y mensaje de error en `Componentes §3.5`», y el del panel ubica el «padre §3.5» en `…-Componentes`. Una página del panel que siga el mapa sale del recorte del plan. El choque se declara: va como aviso al dueño del plan y no se resuelve acá. Mientras tanto se lee el recorte del plan, y cada sección de fuera que haga falta se anota en la parcela que la use.

### Conocimientos que no cargan

- `Template-Blazor-Interactive-Server-Sistema-De-Diseno-V2-Componentes`, los demás `SDD-Default` y `Clean-Architecture-DataManager`: el plan dice no citarlos (§6.8).
- `Stack-DotNet-Capas` (IA.CDD 0.2.0). Condición: «el principal es .NET con `Domain/` y `Application/` (con o sin `Infrastructure/`)». No se cumple porque el principal todavía no tiene código. Carga sola en cuanto la primera parcela cree esas carpetas.
- `App-Hibrida-OTA-Offline-First`, de UICascaron. No está en el catálogo de IA.CDD, ni en el complementario, ni en IA.Knowledge.Base, así que no rige por sí solo. El plan pide importarlo al `Conocimiento/` del complementario (§6.3). Se importa antes de la primera parcela que toque el envío o la actualización (DEC-003).

## 4. Consecuencias

- El lock declara `estilo: Estilo-Web`, los dos de `conocimientos:` y los ocho de `consulta:`.
- Los tres `Template-Blazor-*` rigen sólo si se cumplen las condiciones de §3: render Interactive Server, un solo proyecto con su servidor y el mismo host que su API, bibliotecas de componentes compartidos y la hoja de la forma V2. Si se descarta una, se retiran con otra versión de este ADR.
- La maqueta, paso 11 del orquestador 01, se sirve y se captura con `Plantilla-Maqueta-HTML`.
