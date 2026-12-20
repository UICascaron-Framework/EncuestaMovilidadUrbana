---
id: LAZ-0021
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: corpus
ids:
  - REQ-HIS-Actualizar-Cuestionario@v2
  - REQ-HIS-Forzar-Sincronizacion@v2
  - REQ-CON-Maqueta@v4
antecede: LAZ-0008
deuda:
normalizado:
parcela:
---
# LAZ-0021 · Actualizar el formulario sin estados, por la sincronización

## 1. Duda o hallazgo

Decisión D1, D10 de la devolución 0004 del PO: El formulario baja con la sincronización y vale para su período (D1, D10); no hay estados de actualización aparte.
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.
Continúa LAZ-0008 (`descartado`, con destino al PO): un registro descartado no se reabre; este lo antecede.

## 2. Clasificación

`cambio`, alcance `corpus`.

## 3. Propagación

- Corpus: REQ-HIS-Actualizar-Cuestionario, REQ-HIS-Forzar-Sincronizacion (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: app-envios: la sincronización baja el formulario.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.