---
id: LAZ-0009
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: corpus
ids:
  - REQ-ENT-Respuesta@v2
  - REQ-EPI-Envio-Sin-Perdida@v2
  - REQ-HIS-Envio-Automatico@v2
  - REQ-HIS-Forzar-Sincronizacion@v2
  - REQ-CON-Maqueta@v4
deuda:
normalizado:
parcela:
---
# LAZ-0009 · Sincronizar sube y baja, con comprobante y última sincronización

## 1. Duda o hallazgo

Decisión D10 de la devolución 0004 del PO: Sincronizar sube las encuestas y baja la configuración y el formulario; deja el comprobante «Datos sincronizados», el estado «incompleta» y la marca «Última sincronización»; el modo manual está siempre y el automático se configura; cada encuesta lleva una clave única (devolución 0004, P3).
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.

## 2. Clasificación

`cambio`, alcance `corpus`.

## 3. Propagación

- Corpus: REQ-HIS-Forzar-Sincronizacion, REQ-HIS-Envio-Automatico, REQ-EPI-Envio-Sin-Perdida (versión a subir según 08 §4).
- REQ-CON-Maqueta versión 4: app-envios: comprobante, «Última sincronización» y estado incompleta.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.