---
id: REQ-HIS-Primer-Ingreso
version: 1
epica: REQ-EPI-Toma-Sin-Senal
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Primer-Ingreso

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Con señal, el encuestador ingresa con la clave provisoria, la cambia y configura el desbloqueo con huella o PIN; la app baja el cuestionario vigente y las localidades.

## 2. Criterios

- Dado un encuestador recién dado de alta, cuando ingresa por primera vez con señal, entonces la app le exige cambiar la contraseña y configurar el desbloqueo antes de encuestar.
- Dado un ingreso exitoso, cuando termina, entonces el teléfono tiene el cuestionario vigente y las localidades para trabajar sin señal.

## 3. Trazas

- Sube de: REQ-EPI-Toma-Sin-Senal.
- Fuente: intake §4 («Señal y acceso»); planteo D-3.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
