---
id: LAZ-0018
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: corpus
ids:
  - REQ-HIS-Encuestadores@v2
  - REQ-CON-Maqueta@v4
antecede: LAZ-0005
deuda:
normalizado:
parcela:
---
# LAZ-0018 · El reseteo genera un código nuevo

## 1. Duda o hallazgo

Decisión D18 (sólo el reseteo) de la devolución 0004 del PO: El reseteo de un encuestador genera un código de alta nuevo (P7). El resto de LAZ-0005 sigue descartado.
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.
Continúa LAZ-0005 (`descartado`, con destino al PO): un registro descartado no se reabre; este lo antecede.

## 2. Clasificación

`cambio`, alcance `corpus`.

## 3. Propagación

- Corpus: REQ-HIS-Encuestadores (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: panel-encuestadores: el reseteo con código.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.