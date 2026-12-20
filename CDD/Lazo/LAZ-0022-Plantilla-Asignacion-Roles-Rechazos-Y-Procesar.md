---
id: LAZ-0022
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: normalizado
ids:
  - REQ-ENT-Asignacion@v1
  - REQ-ENT-Corte@v2
  - REQ-ENT-Encuestador@v3
  - REQ-EPI-Administracion@v2
  - REQ-EPI-Seguimiento-Y-Publicacion@v2
  - REQ-HIS-Encuestadores@v2
  - REQ-HIS-Procesar-Y-Reprocesar@v1
  - REQ-HIS-Rechazar-Entregas@v1
  - REQ-CON-Maqueta@v4
deuda:
normalizado: 1.5
parcela:
---
# LAZ-0022 · Plantilla, asignación, roles, rechazos y procesar

## 1. Duda o hallazgo

Decisiones D2, D3, D4 y D7 de la devolución 0004 del PO: la plantilla de encuestadores y la asignación por encuesta, con la vigencia en la asignación y H-1 (§3.2); dos roles, el administrador es el único que entra al panel y sale «coordinación» (H-2); ver y rechazar entregas por encuestador, con motivo, reversible y desde el corte siguiente (H-3); procesar y reprocesar como actos del administrador, lo procesado no vuelve atrás y «Llegó después de procesar» (§3.4). [MC] La lectura de procesar y reprocesar la propuso el agente que acompaña al PO y el PO la aceptó por silencio: sigue [MC] hasta su sí.

## 2. Clasificación

`cambio`, alcance `normalizado` (cambia los destinatarios: dos roles).

## 3. Propagación

- Corpus: ver `ids:`.
- REQ-CON-Maqueta versión 4: en esta maqueta sólo los rótulos, el filtro por encuestador y «Rechazada por el administrador, con el motivo»; lo demás, deuda con destino a la maqueta del panel (LAZ-0002).

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.