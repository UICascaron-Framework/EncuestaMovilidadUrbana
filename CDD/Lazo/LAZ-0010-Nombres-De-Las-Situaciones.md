---
id: LAZ-0010
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: corpus
ids:
  - REQ-CON-Envio-De-Respuestas@v2
  - REQ-ENT-Respuesta@v2
  - REQ-CON-Maqueta@v4
deuda:
normalizado:
parcela:
---
# LAZ-0010 · Un nombre por situación de la encuesta

## 1. Duda o hallazgo

Decisión D9 de la devolución 0004 del PO: Cada situación de una encuesta tiene un solo nombre, el de la tabla de P3 de la devolución 0004, que incluye «Ya había respondido» y «Anulada por el encuestador». Los rótulos se copian carácter por carácter de esa tabla.
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.

## 2. Clasificación

`cambio`, alcance `corpus`.

## 3. Propagación

- Corpus: REQ-ENT-Respuesta, REQ-CON-Envio-De-Respuestas (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: app-envios y panel-seguimiento: todos los rótulos. El enlace de «Anulada por el encuestador» a la encuesta nueva va [MC].

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.