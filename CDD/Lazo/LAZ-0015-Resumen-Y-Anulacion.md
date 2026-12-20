---
id: LAZ-0015
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: corpus
ids:
  - REQ-HIS-Anular-Encuesta@v1
  - REQ-HIS-Tomar-Encuesta@v2
  - REQ-CON-Maqueta@v4
deuda:
normalizado:
parcela:
---
# LAZ-0015 · Resumen con vuelta al dato y anulación de la encuesta guardada

## 1. Duda o hallazgo

Decisión D19 de la devolución 0004 del PO: El resumen lleva a la página del dato y vuelve; la encuesta guardada no se edita: se anula con motivo, sin obligación de hacer otra; la nueva puede abrir con los datos de la anulada; no se controla la presencia (P8).
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.

## 2. Clasificación

`cambio`, alcance `corpus`.

## 3. Propagación

- Corpus: REQ-HIS-Tomar-Encuesta (versión a subir según 08 §4).
- IDs nuevos: REQ-HIS-Anular-Encuesta@nuevo.
- REQ-CON-Maqueta versión 4: app-encuesta: resumen con ida y vuelta; acción anular con motivo.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.