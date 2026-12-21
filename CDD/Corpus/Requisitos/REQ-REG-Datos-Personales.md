---
id: REQ-REG-Datos-Personales
version: 3
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Datos-Personales

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El teléfono, el nombre y el email de la persona son opcionales; el DNI no se pide (D14). Sin consentimiento no se guarda ninguno. En el teléfono van cifrados con la criptografía de .NET y la clave en el Keystore; en el servidor, el teléfono y el DNI sólo como huella con clave y el nombre cifrado. Ninguno aparece en paneles ni resultados.

## 2. Criterios

- Dada una persona que da su teléfono, cuando la respuesta llega al servidor, entonces el servidor guarda sólo la huella con clave, nunca el número.
- Dado un panel o un corte, cuando se muestra, entonces no aparece ningún teléfono, nombre ni DNI.

- (v2, LAZ-0011) Sin datos personales, la dirección se toma como «calle y altura» (D14).

## 3. Trazas

- Sube de: REQ-HIS-Consentimiento.
- Fuente: intake §4 («Persona encuestada»; supuestos de la huella y del cifrado), §8 («Cifrado local»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0011 (devolución 0004) | Sin datos personales, la dirección se toma como «calle y altura» (D14).. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
| v3 | mesa 02 de la maqueta (Validacion-Maqueta/mesa-02/Dictamen.md §3.4) | Sale el DNI y entra el email opcional en el enunciado (propagación de la D14). |
