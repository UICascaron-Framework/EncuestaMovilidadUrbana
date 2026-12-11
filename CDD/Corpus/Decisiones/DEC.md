# Decisiones del agente (DEC-NNN)

> Decisiones de producto fuera de una parcela (las de una parcela van en su campo `decisiones:`). Una fila por decisión; nunca se borran. Cualquier parcela puede agregar filas: la compuerta no le pide dueño.

| DEC | Fecha | Parcela | Decisión | Clase |
|---|---|---|---|---|
| DEC-001 | 2026-12-10 | — | El prefijo de las parcelas es `EMU` (EncuestaMovilidadUrbana) | K0 |
| DEC-002 | 2026-12-10 | — | Sin CI de CDD en el principal: las compuertas de CDD corren en local y su salida va en el PR, como decidió el PO (D11). La CI de este repo controla lo que no necesita la norma: que ningún `ProjectReference` salga del repo (plan de creación de UICascaron §6.1) | K0 |
| DEC-003 | 2026-12-10 | — | `App-Hibrida-OTA-Offline-First` se importa al `Conocimiento/` del complementario antes de la primera parcela que toque el envío o la actualización, y no en el Arranque (ADR-0004) | K0 |
| DEC-004 | 2026-12-10 | — | «Enviada» quiere decir confirmada por el servidor, y un duplicado cuenta una vez (planteo D-9, en el intake 1.2 §4; decide: PO de EncuestaMovilidadUrbana 2026-12-09, firma del intake §14). Lo precisa DT §2.5, casos 1 a 3 → REQ-REG-Enviada-Es-Confirmada y REQ-REG-Estado-De-Lo-No-Confirmado | K3 |
| DEC-005 | 2026-12-10 | — | Las versiones se suman con su base (planteo D-17, en el intake 1.2 §4, y DT §2.1: ya decidido). Lo nuevo es K1: la pregunta se identifica por su id, y una pregunta que cambia de sentido lleva un id nuevo, en una versión compatible o en una edición nueva, para que no se sume con la vieja (C03:19, DT §2.3.2). Si marcarlo pide un campo nuevo en la definición, pasa a K2 con ADR. La juzgó la mesa del Arranque el 2026-12-10 → REQ-REG-Versiones-Se-Suman, REQ-REG-Correcciones-Compatibles. El PO no la objetó (devolución 0002, 2026-12-10 16:23). | K1 |
| DEC-006 | 2026-12-10 | — | El catálogo de provincias son las siete de la demo (Buenos Aires, Chaco, Córdoba, Corrientes, Entre Ríos, Mendoza y Santa Fe), por la simplicidad que pide el PO (R05:12). Sumar las demás es reversible y, si se hace, la lista sale de una fuente oficial abierta. Propuesta de la mesa del Arranque el 2026-12-10 → REQ-CAT-Provincias. El PO no la objetó (devolución 0002, 2026-12-10 16:23). | K1 |
