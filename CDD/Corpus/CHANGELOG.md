# Changelog del corpus

> Una entrada por parcela cerrada. La compuerta `cdd.py cierre` exige que el PR la agregue y que nombre la parcela.

## Índice

- [2026-12-20](#2026-12-20)
- [2026-12-19](#2026-12-19)
- [2026-12-18](#2026-12-18)
- [2026-12-11](#2026-12-11)
- [2026-12-10](#2026-12-10)

## 2026-12-20

- devolución 0004 del PO · LAZ-0009 a LAZ-0022 · REQ-CON-Maqueta v4 (§2 con VIEW-09 app-ajustes y los cambios de vistas, §3 tema oscuro, §5 iteración 4 y camino P). Suben a v2: REQ-HIS-Actualizar-Cuestionario, REQ-EPI-Version-Conservada, REQ-REG-Periodo-Activo, REQ-REG-Reloj, REQ-EPI-Toma-Sin-Senal, REQ-ENT-Respuesta, REQ-CON-Envio-De-Respuestas, REQ-CON-Definicion-Del-Cuestionario, REQ-HIS-Tomar-Encuesta, REQ-HIS-Consentimiento, REQ-EPI-Datos-De-La-Persona, REQ-REG-Datos-Personales, REQ-REG-Repetidos-Por-Huella, REQ-CAT-Motivos, REQ-CAT-Medios, REQ-CAT-Frecuencias, REQ-REG-Rangos-De-La-Respuesta, REQ-REG-Requisito-Visible, REQ-HIS-Forzar-Sincronizacion, REQ-HIS-Envio-Automatico, REQ-EPI-Envio-Sin-Perdida, REQ-REG-Sesion-Sin-Senal, REQ-HIS-Primer-Ingreso, REQ-HIS-Encuestadores, REQ-EPI-Administracion, REQ-EPI-Seguimiento-Y-Publicacion, REQ-ENT-Corte; REQ-ENT-Encuestador a v3. Altas v1: REQ-ENT-Asignacion, REQ-HIS-Rechazar-Entregas, REQ-HIS-Procesar-Y-Reprocesar, REQ-EPI-Configuracion, REQ-HIS-Ajustes-Del-Usuario, REQ-HIS-Anular-Encuesta, REQ-HIS-Pregunta-Filtro.

## 2026-12-19

- maqueta, paso 11 del orquestador 01 · alta de `REQ-CON-Maqueta` v1 (copia de la plantilla, excepción al paso 6) con ocho pantallas en §2: seis de la app y dos del panel de control. La marca y lo que el corpus no dice quedan como preguntas en pantalla. Sin `aprobado:`.

## 2026-12-18

- K3 del PO (ronda 12, 2026-12-12 17:21) · ADR-0004 v3 pasa a `aceptado`, con la decisión K3 «sobre ADR-0004» en su encabezado y el párrafo de la v3 que la da por dada. Testimonio en `CDD/Testimonios/12-*`, con el original literal en el repositorio privado (`REF-0018`). Fuera de parcela.
- decisión del PO (ronda 11, 2026-12-12 17:15) · intake 1.4 y visión v3 sin Keycloak: el encuestador ingresa con usuario y clave contra la API del servidor, la app se desbloquea con la seguridad del teléfono y OIDC con un emisor externo queda sólo teórico (piezas B y A de la ADR-0002 de UICascaron). Ajustan ADR-0003 v2, ADR-0001 v2 (`infra/keycloak` no pasa), ADR-0005 v3 (nota a la opción 2) y las trazas de REQ-REG-Sesion-Sin-Senal. Testimonio en `CDD/Testimonios/11-*`. Firma de la mesa devolucion-0011 con esa delegación y auditor K1. Fuera de parcela.

## 2026-12-11

- conocimientos de los paneles (plan de creación de UICascaron 1.6, §6.8) · ADR-0004 suma a `consulta:` `Template-Blazor-Interactive-Server-SDD-Default` (sólo como padre) y los dos `Template-Blazor-*` que el plan cita para los paneles, con su condición literal evaluada por partes: rigen sólo si se cumplen todas (render Interactive Server, un solo proyecto con su servidor, bibliotecas de componentes compartidos y la hoja V2); se declara el choque entre el recorte del plan y su «Mapa de carga»; la juzgó un auditor y queda en `propuesto` hasta la K3 del PO (I-6), con el lote de la primera Review · lock: tres alias más en `consulta:` · ids: ADR-0004 v2 → v3; ningún REQ cambia.

## 2026-12-10

- siembra · alta de la visión v1 (sin firma K3 todavía), 54 requisitos v1 (8 épicas, 14 historias, 5 entidades, 4 catálogos, 20 reglas y 3 contratos), ADR-0001 a ADR-0005 y DEC-001 a DEC-006, desde el intake 1.2.
- migración IA.CDD 0.15.8 → 0.16.0 (orquestador 07) · cdd/ → CDD/ con la tabla de ADR-0041 §3 (Corpus/, Vision.md, Requisitos/, Decisiones/, Testimonios/, CDD.lock.md), mapa del producto vacío; enlaces traducidos en Vision.md, AGENTS.md, README.md y la ronda 09 (sin respuestas: no es histórica); intake 1.3 en CDD/Intake.md (lo privado en REF-0001 a REF-0005 de EncuestaMovilidadUrbana.Private); visión v2 por la traducción y la fila del intake (sin firma: la v1 tampoco la tenía); ronda 09 retirada y ronda 10 con las dos firmas; lock con cdd_version 0.16.0, cdd_commit 84b99c6, visibilidad:, siglas: y terminos: · parcelas: sin cambio (no hay) · ids: sin cambio · sin contenido: ninguno · pendientes: ninguno · ramas superadas: ninguna · Sólo VIS cambia de versión (1 → 2); ningún otro ID cambia.
- decisiones del PO (devolución 0002, 2026-12-10 16:23) · las tres K1 de la mesa del Arranque, sin objeción del PO: DEC-005 y DEC-006 lo anotan, y ADR-0004 pasa a `aceptado` · observaciones del PO a ADR-0002 (el código postal; la mesa verifica si alcanza solo) y a ADR-0005 (ingreso propio sin Keycloak, la opción 1), asentadas para el lote K2 de la primera Review, que sigue en `propuesto` · ids: ADR-0002, ADR-0004 y ADR-0005 v1 → v2; ningún REQ cambia.

## 2026-12-19

- validación de la maqueta, iteración 1 (mesa 01 con delegación) · `REQ-CON-Maqueta` v1 → v2: estado `con-senal` en VIEW-06 (LAZ-0003, especificado) y filas de §5; LAZ-0001, LAZ-0002, LAZ-0004 y LAZ-0005 quedan `descartado` de esta maqueta, con destino.
- validación de la maqueta, iteración 2 (mesa 01 con delegación) · `REQ-CON-Maqueta` §5: filas de la iteración 2, sin cambio en §2; LAZ-0006 (destinos del ingreso y del desbloqueo) y LAZ-0007 (alta con clave provisoria) nacen `descartado`, con destino. La maqueta se vuelve a mostrar como iteración 3.
- validación de la maqueta, iteración 3 (mesa 01 con delegación) · `REQ-CON-Maqueta` v2 → v3: §1 «Alcance» escrito (las ocho vistas y la entrada, y lo que queda fuera con su LAZ); en §2 la cita de `REQ-HIS-Actualizar-Cuestionario` en VIEW-01 vale sólo por su criterio 3; filas de la iteración 3 en §5, con la deuda aprobada y la convención de los estados de error y de bloqueo. LAZ-0008 (actualizar el cuestionario sin estados en la maqueta) nace `descartado`, con destino. La mesa aprueba con deuda.
