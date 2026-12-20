---
id: LAZ-0011
fecha: 2026-12-20
origen: devolución 0004 del PO
clase: cambio
estado: especificado
alcance: normalizado
ids:
  - REQ-CAT-Frecuencias@v2
  - REQ-CAT-Medios@v2
  - REQ-CAT-Motivos@v2
  - REQ-CON-Definicion-Del-Cuestionario@v2
  - REQ-ENT-Respuesta@v2
  - REQ-EPI-Datos-De-La-Persona@v2
  - REQ-HIS-Consentimiento@v2
  - REQ-HIS-Pregunta-Filtro@v1
  - REQ-HIS-Tomar-Encuesta@v2
  - REQ-REG-Datos-Personales@v2
  - REQ-REG-Repetidos-Por-Huella@v2
  - REQ-CON-Maqueta@v4
deuda:
normalizado: 1.5
parcela:
---
# LAZ-0011 · Cuestionario por hábitos, pregunta filtro, consentimiento en dos partes y datos personales

## 1. Duda o hallazgo

Decisión D8, D13, D14, D15 de la devolución 0004 del PO: La encuesta pregunta por hábitos, no por un diario; el cuestionario va en 0+4 pasos, con el año de nacimiento, el viaje habitual con calle y número, cómo viaja y el contacto opcional al final (P4, P10). El consentimiento tiene dos partes y se registran «no aceptó» y «abandonada en el paso N» (P2). Entra el email y sale el DNI; sin datos personales, «calle y altura»; los repetidos se detectan por teléfono o email (P4); esto cambia lo decidido el 9/12. Antes del consentimiento va la pregunta filtro con el texto literal de P11, que el administrador ajusta.
Los rótulos y textos del PO se copian carácter por carácter de la devolución al especificar; lo marcado [MC] lo propuso el agente que acompaña al PO y el PO lo aceptó por silencio: sigue [MC] hasta su sí.

## 2. Clasificación

`cambio`, alcance `normalizado`.

## 3. Propagación

- Corpus: REQ-CON-Definicion-Del-Cuestionario, REQ-HIS-Tomar-Encuesta, REQ-HIS-Consentimiento, REQ-EPI-Datos-De-La-Persona, REQ-ENT-Respuesta, REQ-CAT-Motivos, REQ-CAT-Medios, REQ-CAT-Frecuencias, REQ-REG-Datos-Personales, REQ-REG-Repetidos-Por-Huella (versión a subir según 08 §4).
- IDs nuevos: REQ-HIS-Pregunta-Filtro@nuevo.
- REQ-CON-Maqueta versión 4: app-consentimiento: pantalla filtro con «Sí», «No» y «No me acuerdo»; paso de contacto; dirección en dos formas.

## 4. Decisión

K3 decidida por el PO en la devolución 0004. Especificado el 2026-12-20: los IDs de `ids:` tienen versión nueva o alta (ver su historial) y REQ-CON-Maqueta pasa a la versión 4; entrada en CDD/Corpus/CHANGELOG.md.