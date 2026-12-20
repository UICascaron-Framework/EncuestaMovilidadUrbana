---
id: REQ-REG-Periodo-Activo
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Periodo-Activo

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Cada edición tiene un período activo. Lo que llega dentro se acepta y entra en la estadística; lo que llega con el período cerrado se guarda para auditoría, con la marca «fuera de período», y no entra en ningún corte. Decide la hora de llegada al servidor. Una edición vieja sigue recibiendo envíos, y cuenta lo que llega dentro de su período.

## 2. Criterios

- Dada una encuesta tomada dentro del período y enviada después del cierre, cuando llega, entonces queda guardada, marcada «fuera de período» y fuera de todo corte (CE-7).
- Dada una edición vieja con el período abierto, cuando le llega un envío, entonces cuenta.

- (v2, LAZ-0013) El cierre es la tercera variante: se sigue tomando hasta sincronizar; lo tomado después del cierre llega «Fuera de período» y el administrador lo acepta o no; el período se puede extender; después de sincronizar cerrado, la app sólo envía (D5). [MC] El aviso del período no frena la toma; el administrador puede aceptar una parte del paquete.

## 3. Trazas

- Sube de: REQ-HIS-Lanzar-Edicion.
- Fuente: intake §4 («Período activo»; supuestos de lo fuera de período a la vista y de las ediciones viejas, intake §4), §10; supuesto [MC] de la hora de llegada (intake §4).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0013 (devolución 0004) | El cierre es la tercera variante: se sigue tomando hasta sincronizar. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
