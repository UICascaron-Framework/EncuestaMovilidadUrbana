---
id: LAZ-0014
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: requerimiento
estado: especificado
alcance: normalizado
ids:
  - REQ-EPI-Configuracion@v1
  - REQ-HIS-Ajustes-Del-Usuario@v1
  - REQ-CON-Maqueta@v4
deuda:
normalizado: 1.5
parcela:
---
# LAZ-0014 · Ajustes del usuario, tema y configuración en dos capas

## 1. Duda o hallazgo

Decisión D12, D16 de la devolución 0004 del PO: La configuración tiene dos capas: fija, con candado, o sugerida; sin señal rige la última recibida (P3). El tema lo elige el usuario; el administrador elige el tema base y no lo puede fijar; el oscuro entra en esta versión (P5).
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.

## 2. Clasificación

`requerimiento`, alcance `normalizado`.

## 3. Propagación

- Corpus: sin ID existente.
- IDs nuevos: REQ-EPI-Configuracion@nuevo, REQ-HIS-Ajustes-Del-Usuario@nuevo.
- REQ-CON-Maqueta versión 4: Vista nueva app-ajustes con el candado; tokens html[data-theme="dark"] en §3 (la paleta es K2). El tema oscuro y la configuración en dos capas son deuda del framework, no falta.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.