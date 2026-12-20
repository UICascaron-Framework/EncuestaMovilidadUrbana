---
id: LAZ-0019
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: corpus
ids:
  - REQ-HIS-Tomar-Encuesta@v2
  - REQ-REG-Sesion-Sin-Senal@v2
  - REQ-CON-Maqueta@v4
antecede: LAZ-0006
deuda:
normalizado:
parcela:
---
# LAZ-0019 · Al desbloquear vuelve a donde estaba

## 1. Duda o hallazgo

Decisión D17 de la devolución 0004 del PO: Al desbloquear, la app vuelve a donde estaba; el borrador se guarda con cada dato y se recupera si Android cerró la app (P6).
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.
Continúa LAZ-0006 (`descartado`, con destino al PO): un registro descartado no se reabre; este lo antecede.

## 2. Clasificación

`cambio`, alcance `corpus`.

## 3. Propagación

- Corpus: REQ-REG-Sesion-Sin-Senal, REQ-HIS-Tomar-Encuesta (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: Estado «Recuperamos la encuesta en el paso 2».

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.