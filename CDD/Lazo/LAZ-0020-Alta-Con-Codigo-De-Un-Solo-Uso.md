---
id: LAZ-0020
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: normalizado
ids:
  - REQ-HIS-Encuestadores@v2
  - REQ-HIS-Primer-Ingreso@v2
  - REQ-REG-Sesion-Sin-Senal@v2
  - REQ-CON-Maqueta@v4
antecede: LAZ-0007
deuda:
normalizado: 1.5
parcela:
---
# LAZ-0020 · Alta con código de un solo uso o con la cuenta del teléfono

## 1. Duda o hallazgo

Decisión D18 de la devolución 0004 del PO: Sin clave provisoria: código de alta de un solo uso con QR y en texto, con vencimiento configurable; la cuenta del teléfono; el administrador habilita una o las dos; el reseteo genera un código nuevo; el administrador ve y revoca equipos (P7).
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.
Continúa LAZ-0007 (`descartado`, con destino al PO): un registro descartado no se reabre; este lo antecede.

## 2. Clasificación

`cambio`, alcance `normalizado`.

## 3. Propagación

- Corpus: REQ-HIS-Primer-Ingreso, REQ-HIS-Encuestadores, REQ-REG-Sesion-Sin-Senal (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: app-ingreso: código y cuenta del teléfono (esta, deuda del framework); panel-encuestadores: alta con código.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.