---
id: REQ-CON-Envio-De-Respuestas
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-CON-Envio-De-Respuestas

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La app envía cada respuesta con una clave idempotente; el servidor confirma lo que guardó y responde 422 a lo observado.

## 2. Criterios

- Dada la misma clave enviada dos veces, cuando llega, entonces el servidor confirma las dos y guarda una.

- (v2, LAZ-0010) Los rótulos del teléfono y del panel son los de la tabla de P3, carácter por carácter: «Datos sincronizados», «Enviada», «Fecha dudosa, para revisar», «Rechazada por el administrador, con el motivo», «Llegó después de procesar», «No aceptó», «Abandonada en el paso N», «Ya había respondido», «Anulada por el encuestador, con el motivo y la que la reemplaza» (D9).

## 3. Trazas

- Sube de: REQ-HIS-Envio-Automatico.
- Fuente: intake §4 («Respuesta fuera de regla»), §5; INT §9 (R-2).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0010 (devolución 0004) | Los rótulos del teléfono y del panel son los de la tabla de P3, carácter por carácter: «Da. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
