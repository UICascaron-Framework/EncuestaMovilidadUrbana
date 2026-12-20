---
id: LAZ-0017
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: normalizado
ids:
  - REQ-EPI-Version-Conservada@v2
  - REQ-HIS-Actualizar-Cuestionario@v2
  - REQ-CON-Maqueta@v4
antecede: LAZ-0004
deuda:
normalizado: 1.5
parcela:
---
# LAZ-0017 · El formulario vale para su período

## 1. Duda o hallazgo

Decisión D1 de la devolución 0004 del PO: El formulario vale para su período; sale «el cuestionario puede cambiar en curso»; una corrección se usa desde la próxima encuesta (§3.1, P1). Se resuelve sin pantalla de versión nueva.
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.
Continúa LAZ-0004 (`descartado`, con destino al PO): un registro descartado no se reabre; este lo antecede.

## 2. Clasificación

`cambio`, alcance `normalizado`.

## 3. Propagación

- Corpus: REQ-HIS-Actualizar-Cuestionario, REQ-EPI-Version-Conservada (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: Sin vista nueva: la duda de LAZ-0004 queda resuelta por la regla.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.