---
id: REQ-CON-Maqueta
version: 4
gobierno: humano           # la aprobación de la maqueta es K3
aprobado: mesa Validacion-Maqueta/mesa-02 2026-12-21 versión: 4 sha256: 56ff5f258e5e6a5bd85c893100f50c88783c9d7f68fce22af0487cac216b4f2c delegacion: CDD/Testimonios/13-Respuestas.md
estilo: Estilo-Web         # alias del conocimiento de estilo (lock)
rutas:
  - maqueta/**
---
# Maqueta del producto

## Índice

1. [Alcance](#1-alcance)
2. [Pantallas](#2-pantallas)
3. [Tokens y hojas](#3-tokens-y-hojas)
4. [Guardias](#4-guardias)
5. [Validación](#5-validación)
6. [Hallazgos al dueño](#6-hallazgos-al-dueño)

## 1. Alcance

El objeto de esta maqueta son las nueve vistas de §2 y la entrada que las enlaza (`maqueta/index.html`):

- siete vistas de la app, en el teléfono: VIEW-01 a VIEW-06 y VIEW-09;
- dos vistas del panel de control, en el escritorio con reflujo a 360 px: VIEW-07 y VIEW-08.

Cada vista entra con los estados de la tabla VIEW·estado de §2, y sólo con ellos.

Queda fuera de esta maqueta, cada punto con el registro del lazo que lo descarta:

| Fuera de esta maqueta | LAZ |
|---|---|
| La pantalla de ingreso al panel | LAZ-0001 |
| Las pantallas de cuatro historias del panel | LAZ-0002 |
| Una encuesta empezada cuando llega una versión nueva del cuestionario | resuelto en la versión 4 por LAZ-0017 |
| La confirmación de dar de baja, resetear e inhabilitar a un encuestador | LAZ-0005 |
| El destino de «Ingresar» con clave válida y de «Desbloquear» | resuelto en la versión 4 por LAZ-0019 |
| La clave provisoria que muestra el alta de un encuestador | resuelto en la versión 4 por LAZ-0020 |
| Los criterios 1 y 2 de `REQ-HIS-Actualizar-Cuestionario`: la definición nueva sin reinstalar y el pedido de reinstalar | resuelto en la versión 4 por LAZ-0021 |

## 2. Pantallas

Línea base: seis pantallas de la app (teléfono, convención móvil de UICascaron) y dos del panel de control (escritorio, con reflujo a 360 px). Lo que el corpus no dice va como pregunta abierta en la pantalla (`mq-nota`); la marca la aprobó el PO el 2026-12-19 ([`13-Respuestas.md`](../../Testimonios/13-Respuestas.md), P2): el nombre es «Trayecto», con la bajada «Encuesta de movilidad» en el ingreso y en el inicio; las piezas son «Trayecto» (app), «Trayecto · Panel» y «Trayecto · Resultados» (panel público, sin vista en esta maqueta). El emblema son dos puntos unidos por un trazo curvo punteado, el origen hueco y el destino lleno, sin pin de mapa (`maqueta/assets/emblema.svg`, en `currentColor`). El color es el perfil d de la Guía de Estilo de UICascaron (`#1D5E84`).

| Pantalla | Archivo | Historia |
|---|---|---|
| VIEW-01 Inicio de la app (marca) | `maqueta/app-splash.html` | REQ-REG-Sesion-Sin-Senal, REQ-HIS-Actualizar-Cuestionario (la definición baja al sincronizar; sin estados de actualización, LAZ-0017) |
| VIEW-02 Ingreso y desbloqueo: la clave propia, un código de alta o la cuenta del teléfono (D18) | `maqueta/app-ingreso.html` | REQ-REG-Sesion-Sin-Senal, REQ-ENT-Encuestador (ADR-0003) |
| VIEW-03 Primer ingreso | `maqueta/app-primer-ingreso.html` | REQ-HIS-Primer-Ingreso |
| VIEW-04 Consentimiento | `maqueta/app-consentimiento.html` | REQ-HIS-Consentimiento, REQ-REG-Datos-Personales, REQ-REG-Repetidos-Por-Huella |
| VIEW-05 Tomar una encuesta | `maqueta/app-encuesta.html` | REQ-HIS-Tomar-Encuesta, REQ-REG-Requisito-Visible, REQ-REG-Rangos-De-La-Respuesta, REQ-HIS-Terminar-Con-Su-Version |
| VIEW-06 Sin señal y envío pendiente | `maqueta/app-envios.html` | REQ-HIS-Envio-Automatico, REQ-HIS-Forzar-Sincronizacion, REQ-REG-Estado-De-Lo-No-Confirmado |
| VIEW-07 Encuestadores (panel) | `maqueta/panel-encuestadores.html` | REQ-HIS-Encuestadores, REQ-ENT-Encuestador, REQ-REG-Baja-Corta-Sesion (ADR-0005) |
| VIEW-08 Seguimiento (panel) | `maqueta/panel-seguimiento.html` | REQ-HIS-Seguimiento, REQ-REG-Fuera-De-Regla, REQ-REG-Repetidos-Por-Huella |
| VIEW-09 Ajustes del usuario (nueva) | `maqueta/app-ajustes.html` | REQ-HIS-Ajustes-Del-Usuario, REQ-EPI-Configuracion |

<!-- Tabla VIEW·estado: una fila por estado de cada vista. La columna data-estado lleva exactamente
los valores de data-estados de la vista; cada uno tiene su section.mq-estado. -->

| Vista | Estado | data-estado | Cómo se demuestra |
|---|---|---|---|
| VIEW-01 | Arrancando | `cargando` | Emblema y nombre de la marca, con su bajada, y aviso de preparación; abre en este estado |
| VIEW-01 | Sin sesión | `vacio` | Teléfono sin sesión: pide ingresar, que necesita señal |
| VIEW-01 | Con sesión | `datos` | Sesión vigente: pide desbloquear con la seguridad del teléfono |
| VIEW-01 | Error al arrancar | `error` | Error genérico de arranque, con texto de ejemplo |
| VIEW-02 | Formulario | `vacio` | Usuario y la clave que eligió la persona, «Tengo un código de alta» y «Entrar con la cuenta del teléfono»; quien olvidó la clave pide al administrador un código nuevo (LAZ-0018, LAZ-0020) |
| VIEW-02 | Verificando | `cargando` | Esqueletos mientras el servidor verifica |
| VIEW-02 | Desbloqueo | `datos` | Sesión vigente: huella o PIN |
| VIEW-02 | Clave incorrecta | `error` | Usuario o clave no coinciden, o cuenta inhabilitada o dada de baja |
| VIEW-02 | Sin señal | `sin-senal` | Ingresar pide señal; con la sesión vencida se sigue encuestando |
| VIEW-03 | Código de alta | `vacio` | Código de un solo uso con QR o en texto, o la cuenta del teléfono; sin clave provisoria (LAZ-0020) |
| VIEW-03 | Elegir la clave | `clave` | La persona elige su clave |
| VIEW-03 | Configurar desbloqueo | `desbloqueo` | Desbloqueo obligatorio con huella o PIN |
| VIEW-03 | Bajando datos | `cargando` | Descarga del cuestionario vigente y de las localidades |
| VIEW-03 | Listo | `datos` | Versión del cuestionario y localidades en el teléfono |
| VIEW-03 | Sin descarga | `error` | La descarga falla: el primer ingreso necesita señal hasta el final |
| VIEW-04 | Parte 1 · participar | `datos` | Aceptar participar, obligatorio para empezar |
| VIEW-04 | Parte 2 · datos personales | `form` | Teléfono, email y nombre opcionales, con su finalidad |
| VIEW-04 | Sin datos personales | `vacio` | Sigue sin teléfono, nombre ni email; el viaje con calle y altura |
| VIEW-04 | Cargando | `cargando` | Esqueletos mientras se arma la explicación |
| VIEW-04 | Teléfono inválido | `error` | Formato inválido; se corrige o se deja vacío |
| VIEW-04 | Pregunta filtro | `filtro` | La pregunta filtro con «Sí», «No» y «No me acuerdo»; abre en este estado |
| VIEW-04 | Ya había respondido | `ya-respondio` | Con «Sí», la encuesta termina y queda «Ya había respondido» |
| VIEW-04 | No aceptó | `no-acepto` | Parte 1 rechazada: se registra «No aceptó», sin datos |
| VIEW-04 | Abandonada | `abandonada` | Se registra «Abandonada en el paso N», sin las respuestas |
| VIEW-05 | Sin cuestionario | `vacio` | Sin definición en el teléfono: ingresar con señal |
| VIEW-05 | Cargando | `cargando` | Abre la versión del cuestionario |
| VIEW-05 | Paso 1 | `datos` | Requisito de cada pregunta antes del campo; localidades homónimas con su provincia |
| VIEW-05 | Dato no válido | `form-error` | El control del año de nacimiento dice cuál dato y por qué, y deja confirmarlo |
| VIEW-05 | Resumen | `resumen` | Resumen que se confirma con la persona antes de guardar |
| VIEW-05 | Guardada | `exito` | Guardada con su versión; «Por enviar» sube |
| VIEW-05 | Error | `error` | No se pudo guardar en el teléfono; lo respondido queda |
| VIEW-05 | Paso 2 | `viaje` | El viaje habitual con calle y número, para qué y días por semana |
| VIEW-05 | Recuperada | `recuperada` | «Recuperamos la encuesta en el paso 2» |
| VIEW-05 | Paso 3 | `como-viaja` | Cómo viaja |
| VIEW-05 | Paso 4 | `contacto` | Contacto opcional: nombre, teléfono y email |
| VIEW-05 | Cambiar desde el resumen | `salto` | La página del dato con «Volver al resumen» |
| VIEW-06 | Sin señal, con pendientes | `datos` | «Por enviar: 3», chip «Sin señal» y botón para sincronizar |
| VIEW-06 | Con señal, con pendientes | `con-senal` | «Por enviar: 3», chip «Con señal»; «Sincronizar ahora» empieza el envío y lleva a «Enviando» (LAZ-0003) |
| VIEW-06 | Nada por enviar | `vacio` | «Por enviar: 0»: todo confirmado |
| VIEW-06 | Enviando | `cargando` | Envío en curso, con el chip «Con señal» |
| VIEW-06 | Rechazada o con error | `error` | Rechazada con su motivo y con error en Diagnóstico; no se reintentan |
| VIEW-06 | Sincronizada | `sincronizada` | «Datos sincronizados» con el comprobante y «Última sincronización: hoy 18:42» |
| VIEW-06 | Sincronización incompleta | `incompleta` | «incompleta: se enviaron 8 de 12.» |
| VIEW-06 | Estados en el teléfono | `anulada` | Los estados del teléfono de la tabla de P3, con «Anulada» y su motivo |
| VIEW-06 | Período terminado | `periodo` | Aviso sin freno: «El período terminó el 31/03. Lo que tomes queda para que el administrador decida» |
| VIEW-06 | La encuesta cerró | `cerrada` | «La encuesta cerró: sólo enviar» |
| VIEW-07 | Sin encuestadores | `vacio` | Lista vacía y alta del primero |
| VIEW-07 | Cargando | `cargando` | Esqueletos de la lista |
| VIEW-07 | Con datos | `datos` | Tabla con estado y clave; resetear, inhabilitar y dar de baja en el menú de la fila |
| VIEW-07 | Alta | `alta` | Alta con código de un solo uso; el reseteo genera un código nuevo (LAZ-0018, LAZ-0020) |
| VIEW-07 | Error | `error` | Falla al recuperar la lista |
| VIEW-08 | Sin respuestas | `vacio` | Nada recibido en el período activo |
| VIEW-08 | Cargando | `cargando` | Esqueletos del seguimiento |
| VIEW-08 | Con datos | `datos` | Cifras, filtros por día, encuestador y localidad, y marcas «observada» y «fuera de período» |
| VIEW-08 | Error | `error` | Falla al recuperar el seguimiento |
| VIEW-09 | Ajustes | `datos` | Tema claro, oscuro o del sistema; lo sugerido y lo fijo con el candado «lo definió el administrador» |
| VIEW-09 | Diagnóstico | `diagnostico` | Detalle de la versión del formulario |

### Cambios de la versión 4 (devolución 0004 del PO)

- app-consentimiento: la pantalla filtro, con «Buen día. Antes de empezar: ¿ya le hicieron esta encuesta sobre cómo viaja en la ciudad?» y «Sí», «No» y «No me acuerdo»; el consentimiento en dos partes (LAZ-0011).
- app-encuesta (VIEW-05): los pasos nuevos (LAZ-0011); el error en el control (LAZ-0012); el resumen con salto y vuelta y la anulación (LAZ-0015); «Recuperamos la encuesta en el paso 2» (LAZ-0019); el pie de versión (LAZ-0016); sale el ejemplo «520 km».
- app-envios (VIEW-06): «Sincronizar · 3 por enviar»; «Datos sincronizados» con el comprobante e «incompleta: se enviaron 8 de 12.»; «Última sincronización: hoy 18:42»; los estados del teléfono de la tabla de P3, con «Anulada, con el motivo»; el aviso del período y «sólo enviar» (LAZ-0009, LAZ-0010, LAZ-0013, LAZ-0021).
- app-primer-ingreso (VIEW-03) y app-ingreso (VIEW-02): el código o el QR, la cuenta del teléfono y elegir la clave; la clave provisoria desaparece (LAZ-0020).
- app-splash (VIEW-01): el criterio 3 pasa a «baja al sincronizar»; no hay vista de versión nueva (LAZ-0017).
- app-ajustes (VIEW-09, nueva): tema claro u oscuro y lo sugerido; lo fijo con el candado «lo definió el administrador» (LAZ-0014).
- panel-seguimiento (VIEW-08): sólo los rótulos de la tabla de P3, con «Fecha dudosa, para revisar», «Rechazada por el administrador, con el motivo» y «Llegó después de procesar», y el filtro por encuestador (LAZ-0010, LAZ-0022).
- panel-encuestadores (VIEW-07): sólo el alta y el reseteo con código (LAZ-0018, LAZ-0020).

- Mesa 02 (2026-12-21): parches A y P del Dictamen de `Validacion-Maqueta/mesa-02/` (§3.1 a §3.3), con el antes y el después en su acta; el pie de versión va en las vistas con barra inferior; los tres botones de la pregunta filtro con el mismo peso; las filas de LAZ-0004, 0006, 0007 y 0008 de «Fuera de esta maqueta» dicen en qué registro de la versión 4 se resolvieron.

**Deuda con destino a la maqueta del panel (LAZ-0002):** la plantilla de encuestadores, la encuesta con su período y su asignación, rechazar entregas, procesar y reprocesar, y la configuración (LAZ-0022, LAZ-0013, LAZ-0014).

**Deuda del framework (va como diseño en la maqueta, no como falta):** el tema oscuro, el ingreso con la cuenta del teléfono, la configuración en dos capas y el componente de pie.

## 3. Tokens y hojas

<!-- Hoja de tokens de la maqueta (fuente) y su copia o traducción en la app (destino).
Los pares texto/fondo que la maqueta usa se declaran en la misma hoja, uno por línea en un comentario:
  /* contraste: --texto sobre --fondo texto      (4,5:1)
     contraste: --borde-control sobre --superficie ui   (3:1, borde o ícono que identifica un control) */
Se declara todo par que aparece en una pantalla; un borde sólo decorativo no se declara.
tokens.css define los roles que consumen componentes.css y escala.css (Knowledge-Estilo-Web §3), en claro
y oscuro; un producto con prefijo propio los define como puente (--primario: var(--<pfx>-primario)).
La escala por rol se carga ÚLTIMA y no lleva colores. Regla completa: Knowledge-Estilo-Web §2.1 y §3. -->

| Hoja | Rol | Orden de carga |
|---|---|---|
| `maqueta/assets/tokens.css` | Marca (perfil d de UICascaron, `#1D5E84`): roles de color en claro y oscuro, pares de contraste | 1 |
| `maqueta/assets/componentes.css` | Componentes del cascarón (copia sin editar) | 2 |
| `maqueta/assets/propio.css` | Componentes propios del producto, prefijo `emu-`, y la regla de `mq-nota` que `maqueta.css` no trae | 3 |
| `maqueta/assets/maqueta.css` | Instrumento `mq-` (sólo maqueta) | 4 |
| `maqueta/assets/escala.css` | Escala por rol y correcciones por selector de componente | Última |


**Tema oscuro (`html[data-theme="dark"]`, versión 4).** La regla es del PO (P5): el usuario elige el tema; el administrador elige el base y no lo puede fijar; el oscuro entra en esta versión. La paleta es decisión de especialidad, aviso de regla 9: se toma la del perfil d que `tokens.css` ya trae en `:root[data-theme="dark"]`. Contraste medido (WCAG 2.x, 20/12): `--ink #e7ebf0` sobre `--bg #14181d` 14,89:1 y sobre `--surface #1c2128` 13,52:1; `--muted #a3adba`/`--surface` 7,12:1; `--sobre-primario #0B1A24`/`--primario #8CC4E6` 9,39:1; `--primario`/`--surface` 8,6:1; `--danger #f2b8bd`/`--surface` 9,53:1 y /`--danger-tint #3b1d21` 8,94:1; `--borde-control #7f8a99`/`--surface` 4,62:1 (control, 3:1). Todos pasan AA.

## 4. Guardias

```bash
python3 <FW>/CDD/Gates/cdd.py tokens maqueta/assets/tokens.css <destino>   # bloquea
python3 <FW>/CDD/Gates/cdd.py estilo maqueta/assets/escala.css <copia>     # bloquea, si hay copia literal
python3 <FW>/CDD/Gates/cdd.py clases --hojas maqueta/assets/*.css --usos maqueta/*.html maqueta/assets/*.js   # bloquea, línea base 0
python3 <FW>/CDD/Gates/cdd.py contraste maqueta/assets/tokens.css          # bloquea: pares declarados, cada tema
python3 <FW>/CDD/Gates/cdd.py reflujo maqueta/*.html                        # bloquea: desborde 0 en 320, 360, 768, 1024 y 1440, cada estado
python3 <FW>/CDD/Gates/cdd.py rotulos maqueta/*.html                        # bloquea: sin códigos del proceso visibles, una primaria por estado
```

<!-- reflujo necesita Chromium en el host (o --navegador RUTA); sin navegador sale 2 «sin instrumento» y la vista
no se da por verificada. Una tabla con más de dos columnas lleva dtable--tarjetas y data-label en cada td; las
acciones de fila van en el menú (details.menu) y lo destructivo, sólo ahí y con data-destructivo
(Knowledge-Estilo-Web §7.1). Con --captura DIR se guarda la captura de cada vista en cada ancho dado; --estado E captura ese estado. -->

<!-- rotulos: el texto visible (y aria-label, alt, placeholder, title) no muestra CU-, VIEW-, RN-, ADR-, REQ-,
PAR-, SPR-, LAZ- ni los prefijos propios del producto, que se declaran con --prefijos (la lista se reemplaza
entera). La trazabilidad va en data-vista, data-cu o un data-* propio, o en un archivo; el sello, las notas y la
barra de estados (mq-sello, mq-nota, mq-bar) pueden llevarla. Si la cabecera tiene la primaria, la acción de un
estado va como btn (Knowledge-Estilo-Web §6.1). -->

## 5. Validación

<!--
Cada iteración de validación con quien valida deja una fila. Se muestra por el orquestador 01, §3 paso 11. Dos caminos:
  A · parche sin concepto: corrección cosmética o de disposición que no cambia vista, historia, regla,
      actor ni estado. Se aplica en la maqueta y se registra acá (LAZ: —).
  B · reporte con concepto: todo lo demás. Abre un registro del lazo (<FW>/CDD/Orchestrator/08-Realimentar.md)
      ANTES de tocar la maqueta; la matriz de propagación está en su §4. La maqueta no decide nada.
Tope: tres iteraciones de corrección. La tercera corrección se muestra una vez más; si no queda aprobada, se detiene: se informa
qué quedó pendiente y el caso pasa a la persona, que decide si vuelve a la especificación.
La aprobación (aprobado:) se escribe recién con todos los LAZ de la maqueta en `especificado` o `descartado`.
Iteración: toda ronda con observación lleva número, también la que aprueba sin corrección (Camino —). El tope
cuenta las rondas con Camino A o B, desde IA.CDD 0.8.0; si la persona decide seguir, vuelve a contar desde cero. Una regeneración por norma y las filas anteriores llevan —.
Capturas: cada fila con observación deja, de lo observado, una a 1440 y otra a 360 px en
<COM>/Validacion-Maqueta/iteracion-NN/, con NN igual a la Iteración. Sin capturas retroactivas.
Aprobación suspendida: mientras un LAZ abierto tenga `origen: maqueta` o nombre este contrato, la aprobación queda
suspendida toda, sin borrar `aprobado:`. `cdd.py lazo` avisa; `--exigir-maqueta` falla y detiene el recorte. El
filtro es por texto: un LAZ que toca una pantalla sin nombrar el contrato lo marca la revisión. Si el cierre del LAZ
cambió la maqueta, hace falta firma nueva; la guardia no lo mira y su verde no certifica qué cubre la firma.
-->

| Iteración | Fecha | Vía (persona, mesa, prompt, a mano) | Observación literal | Camino (A/B/—) | Cambio en la maqueta | LAZ |
|---|---|---|---|---|---|---|
| — | 2026-12-19 | prompt (rondas de juicio de experiencia de usuario anteriores a la validación) | Construcción de las nueve vistas y rondas de juicio sin quien valida | — | Construcción y marca Trayecto | LAZ-0001, LAZ-0002 |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-03: falta el estado con señal y con pendientes; «Sincronizar ahora» no tiene destino y el chip dice «Sin señal» mientras se envía | B | Estado `con-senal` en VIEW-06; «Sincronizar ahora» lleva a «Enviando»; el chip sigue al estado | LAZ-0003 |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-04: no hay estado para una encuesta empezada cuando llega la versión siguiente | B | Ninguno: descartado de esta maqueta, lo decide el dueño del producto | LAZ-0004 |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-19: en VIEW-07 no hay estado para dar de baja, resetear ni inhabilitar | B | Ninguno: descartado de esta maqueta, va a la maqueta del panel | LAZ-0005 |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-01: «Empezar», «Encuestar» y los dos «Nueva encuesta» abren la encuesta sin pasar por el consentimiento | A | Esas entradas, más «Seguir encuestando» y «Continuar», van a `app-consentimiento.html` | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-02: el error «520 km» está fijo y el recorrido de tres pasos no se puede seguir | A | Forma mínima: sin valor fijo; «Siguiente» del error lleva al resumen | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-05: en el paso 1, «Siguiente» queda fuera de la vista | A | Acciones del paso 1 fijas al pie, encima de la barra inferior | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-06: el inicio y el ingreso no tienen salida | A | `recorrido.js` en ingreso y splash; «Ingresar», «Desbloquear», «Volver a intentar» y los «Reintentar» llevan a su estado | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-07: enlaces muertos en el menú («Diagnóstico», «Cerrar sesión») | A | «Cerrar sesión» lleva al ingreso; «Diagnóstico» dice que no está en esta maqueta | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-08: la insignia de «Por enviar» se pinta con `--primario` y `--secundario` no existe | A | `--secundario` y `--sobre-secundario` en `tokens.css`, insignia con ellos y su par medido con `contraste` | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-14: «Clave nueva» se describe con una nota interna de la maqueta | A | Sin el `aria-describedby` que apuntaba a la nota | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-15: las opciones del menú ⋮ miden 40 px | A | Opciones de 48 px en la hoja propia (la escala trae 24 y 44) | — |
| 1 | 2026-12-19 | mesa 01 (delegación) | M-18: la tabla de iteraciones no tiene filas | A | Filas cargadas | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-01: «Encuestar», en la barra inferior de Consentimiento y de Encuesta, entra al paso 1 sin consentimiento | A | «Encuestar» lleva a `app-consentimiento.html` desde las tres vistas con barra inferior | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-02: la insignia «3» es fija y contradice «Por enviar: 4» y «Por enviar: 0»; lleva `aria-label` en un `span` | A | La insignia y el nombre del enlace salen del dato `data-pendientes` del estado visible; la insignia va con `aria-hidden` y sin `aria-label` | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-03: enlaces a `#` sin respuesta ni nota («Diagnóstico» de la barra, «Abrir Diagnóstico», «Versión del cuestionario», «Sincronizar ahora» sin señal) | A | Cada enlace a `#` lleva un aviso visible y `aria-disabled="true"`; «Sincronizar ahora» con señal lleva a «Enviando» por `?estado=` | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-04: «Arrancando» no tiene salida | A | Dos enlaces rotulados, «Seguir sin sesión» y «Seguir con sesión», con una nota de que en la app la pantalla pasa sola | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-05: «Fuera de regla» dice «520 km supera el máximo de 500.» con la distancia vacía | A | El campo de la distancia trae 520 en ese estado | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-06: en «Formulario», que dice «Ingresar pide señal», el chip dice «Sin señal» | A | `data-chip` en los cinco estados de VIEW-02 | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-07: «Desbloquear» del inicio abre «Formulario» y no «Desbloqueo» | A | «Desbloquear» lleva a `app-ingreso.html?estado=datos` | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-08: «Ingresar» no bifurca: con clave provisoria abre «Desbloqueo» | A | «Ingresar con clave provisoria» lleva a VIEW-03 «Cambiar la clave»; «Ingresar con clave válida» queda rotulada, sin destino | LAZ-0006 |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-09: el contrato no dice a dónde se va después de desbloquear, ni después de ingresar con una clave válida | B | Ninguno más que el rótulo: las dos salidas llevan aviso y una nota de que el destino no está definido; lo decide el dueño del producto | LAZ-0006 |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-10: la encuesta no reacciona a lo cargado y el rótulo dice «de 3» sin paso 3 | A | Forma mínima: una nota en el resumen dice que trae valores de ejemplo y que la maqueta no valida ni arrastra lo cargado (cita REQ-REG-Rangos-De-La-Respuesta); el contador dice «de 2» | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-11: el alta de un encuestador no muestra la clave provisoria | B | Ninguno: descartado de esta maqueta, va a la maqueta del panel | LAZ-0007 |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-12: las notas en pantalla dicen «el corpus» | A | Las notas dicen «la especificación» | — |
| 2 | 2026-12-19 | mesa 01 (delegación) | N-13: el sello dice «iteración 0» | A | El sello dice «iteración 3», la ronda en que se muestra | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | H30: VIEW-01 cita Actualizar-Cuestionario y sólo tiene la actualización fallida; los criterios 1 y 2 no tienen pantalla | B | Ninguno: descartado de esta maqueta. El criterio 1 va a la parcela de la historia, como prueba de aceptación; el 2, al dueño del producto con LAZ-0004 | LAZ-0008 |
| 3 | 2026-12-19 | mesa 01 (delegación) | H32: en «Fuera de regla», «Siguiente» está activo y lleva al resumen | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta (antes de implementar VIEW-05). Se dibuja con la convención de esta iteración | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | C1c-01: la acción fija está sólo en el paso 1 | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta (antes de implementar VIEW-05): acciones fijas al pie en todos los pasos, en el resumen y en el error | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | H31: «Paso 1 de 2» contra los tres pasos de la historia | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta: rótulo y nota dicen lo mismo. Qué preguntas van en cada paso lo responde el dueño del producto | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | H33: «Por enviar» dice 4 al guardar y 3 en la página siguiente | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta: una nota dice que cada página trae su propio ejemplo | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | H35: la pregunta filtro no se dibuja | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta: un lugar con rótulo provisorio. El texto lo da el dueño del producto | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | H37: los filtros de Seguimiento no tienen opciones y los datos de ejemplo no cruzan | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta. Destino: la maqueta del panel (LAZ-0001 y LAZ-0002) | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | C3c-01: un enlace con `aria-disabled` se activa igual | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta: el recorrido cancela la activación de los enlaces con `aria-disabled="true"` | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | Q-10: Escape en el menú ⋮ (regla sin verificar) y la convención «acción = `button`» | — | Ninguno: deuda aprobada: se corrige en la próxima regeneración de la maqueta. Destino: la Guía de Estilo, antes de la maqueta siguiente | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | H34: «Desbloqueo» no tiene ningún control activo; la sesión vencida sí puede seguir | — | Ninguno: pregunta al dueño del producto en LAZ-0006 | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | C1c-02: la salida de «Desbloqueo» | — | Ninguno: pregunta al dueño del producto en LAZ-0006, con la evidencia de C1c-02 | — |
| 3 | 2026-12-19 | mesa 01 (delegación) | Convención para los estados de error y de bloqueo (H32) | — | Ninguno. En un estado de error o de bloqueo que impide avanzar, toda acción no disponible se dibuja no disponible, con `aria-disabled` y aviso; esto deja sin efecto la forma mínima registrada para M-02 en la iteración 1 ("Siguiente" del error lleva al resumen). Esa forma cambiaba la regla de VIEW-05 «Fuera de regla» («no avanza y dice qué falta»), y un cambio de regla no es Camino A. La maqueta de `63e77a9` la dibuja activa: es la deuda de H32 | — |
| 4 | 2026-12-20 | devolución 0004 del PO | Las decisiones de §3 y §5 de la devolución (D1 a D21) | B | Contrato versión 4 (§2, §3); la maqueta se construye después | LAZ-0009, LAZ-0010, LAZ-0011, LAZ-0012, LAZ-0013, LAZ-0014, LAZ-0015, LAZ-0016, LAZ-0017, LAZ-0018, LAZ-0019, LAZ-0020, LAZ-0021, LAZ-0022 |
| 5 | 2026-12-21 | mesa 02 (delegación) | Hallazgos de C1, C2 y C3 sobre la versión 4, y H10 a H14 del juicio 04 | A y P | Parches del Dictamen de la mesa 02, §3.1 a §3.3 (A: texto, marcado y blancos táctiles; P: tiempo del viaje fuera del cuestionario, peso de los botones del filtro, pie de versión, VIEW-02 y la tabla de §1 alineadas con la D18) | — |

Capturas de la iteración 1: `<COM>/Validacion-Maqueta/verificacion/`, la matriz a 360 y 1440 px de lo que vio la mesa.

Capturas de la iteración 2: `<COM>/Validacion-Maqueta/verificacion-02/`, lo que observó la mesa.

Capturas de lo observado en la iteración 3: `<COM>/Validacion-Maqueta/verificacion-03/`.

Cada deuda aprobada de la iteración 3 es condición del paso 0 de la próxima maqueta: quien la juzgue comprueba que quedó corregida.

La mesa 01 aprueba en la iteración 3 la maqueta del commit `63e77a9` del principal, con la deuda de las filas anteriores.


**Ciclo nuevo (versión 4).** La iteración 4 abre un ciclo: el tope de tres iteraciones de corrección se cuenta de nuevo desde ella.

**Camino P, parche chico (regla del PO, devolución 0004, Pregunta P, aprobada el 20/12/2026: «sí, va»).**
- **La mesa puede corregir y aprobar** si el parche no toca nada de lo que decidió el PO: la historia, las reglas, los nombres de la pregunta 3, los textos de la 11 y lo demás de esta devolución.
- **El parche queda en el acta de la firma,** con el antes y el después, y le llega al PO como aviso de regla 9. Si no le gusta, lo revierte.
- **Si toca algo que decidió el PO, vuelve a él,** aunque sea chico.

La firma de la versión 4 la da otra mesa; la línea `aprobado:` firma la versión 3 y no se reescribe hasta entonces.

## 6. Hallazgos al dueño

<!--
Una fila por falla medida (cdd.py contraste u otra medición con cifra) en una capa que no es de este producto:
el sistema de diseño de la organización, un paquete o una plantilla ajena. La capa ajena no se toca: se corrige
en la capa propia (una hoja posterior que redefine el valor) y se eleva al dueño con la cifra y el reemplazo
propuesto. Lo que falla en la capa propia no va acá: se corrige y la guardia vuelve a 0. No se rebaja el umbral
ni se retira el par. La fila se cierra (Estado: cerrado) cuando el dueño responde; mientras tanto queda abierta.
-->

| Fecha | Capa dueña | Par | Tema | Razón medida | Umbral | Corrección en la capa propia | Elevado a / vía | Estado |
|---|---|---|---|---|---|---|---|---|
