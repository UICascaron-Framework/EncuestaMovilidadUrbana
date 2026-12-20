---
id: LAZ-0013
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: normalizado
ids:
  - REQ-ENT-Respuesta@v2
  - REQ-EPI-Toma-Sin-Senal@v2
  - REQ-REG-Periodo-Activo@v2
  - REQ-REG-Reloj@v2
  - REQ-CON-Maqueta@v4
deuda:
normalizado: 1.5
parcela:
---
# LAZ-0013 · Período de la encuesta y cierre

## 1. Duda o hallazgo

Decisión D5, D6 de la devolución 0004 del PO: El cierre es la tercera variante: se sigue tomando hasta sincronizar, el administrador acepta o no lo que llega fuera de período, el período se puede extender y, después de sincronizar cerrado, la app sólo envía (§3.3). Decide la hora de toma, con la marca «Fecha dudosa» (§3.4).
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.

## 2. Clasificación

`cambio`, alcance `normalizado`.

## 3. Propagación

- Corpus: REQ-REG-Periodo-Activo, REQ-REG-Reloj, REQ-EPI-Toma-Sin-Senal, REQ-ENT-Respuesta (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: App: aviso del período [MC: aviso sin freno]; panel: «Fecha dudosa» y la aceptación [MC: aceptación parcial del paquete] con destino a la maqueta del panel (LAZ-0002).

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.