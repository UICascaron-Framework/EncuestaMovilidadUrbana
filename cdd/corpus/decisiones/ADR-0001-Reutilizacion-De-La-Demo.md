---
id: ADR-0001
version: 1
gobierno: humano             # material: humano; aditiva y reversible: parcela
estado: propuesto            # K2: lo aprueba el PO en lote en la primera Review
rutas: []
---
# ADR-0001 · Qué se reutiliza de la demo de UICascaron

## Índice

1. [Contexto](#1-contexto)
2. [Opciones](#2-opciones)
3. [Decisión](#3-decisión)
4. [Consecuencias](#4-consecuencias)
5. [Inventario](#5-inventario)

## 1. Contexto

La demo de UICascaron traía una encuesta de movilidad urbana. Al separar el framework de sus ejemplos, el dominio de la encuesta salió de UICascaron:
- en el corte 4/8 (`f7fe5e4`) salieron `Pages/Encuesta.razor` (quedó como `Formulario.razor`), `Pages/Localidades.razor` y `Bridge/LocalidadBridgeRepository.cs`;
- en el corte 5/8 (`6406e0a`) salieron `Core/Domain` y `Core/Application`, con sus pruebas;
- en el corte 6/8 (`ec20f3a`) se trasladaron las definiciones `encuesta-movilidad`, registradas en `Demo/definiciones/trasladadas.json` con destino EncuestaMovilidadUrbana.

Lo que se trasladó quedó en la etiqueta `antes-del-corte` (`648ef6c`). Es material de partida: entra por parcelas, nunca en bloque, cada una con su requisito, sus pruebas y el commit de origen. Lo pide el plan de creación de UICascaron (§5.3 y §6.3), que también pide que el Arranque haga el inventario por ruta y commit y que un ADR diga qué se reutiliza.

El intake cambia parte de lo que hacía la demo (intake §4, §8):
- el nombre de la persona pasa de obligatorio a opcional;
- las localidades las carga la coordinación;
- la sesión dura 180 días sin uso, no 30 minutos;
- se suman el teléfono con huella, el período activo, la publicación por cortes y la administración de usuarios.

## 2. Opciones

1. **Reutilizar por parcelas, pieza por pieza, adaptando cada una a su requisito** (reversible: cada parcela se puede rehacer). Las reglas y los catálogos ya probados se conservan, y lo que el intake cambia se cambia en la parcela que lo toca.
2. **Escribir todo de cero desde el corpus.** Pierde reglas y pruebas que ya pasaban en la demo, sin ganar nada que el corpus pida.
3. **Copiar el dominio entero en un PR.** Lo prohíbe el plan (§5.3): un PR con código fuera de una parcela no pasa `cdd.py cierre --pr`.

## 3. Decisión

Opción 1, propuesta por el conductor del Arranque (K2: dependencia y esquema). La juzgó la mesa del Arranque el 2026-12-10, con revisor, mesa y refutador: la acepta, con los ajustes del inventario que ya están aplicados acá. La aprueba el PO en lote, en la primera Review.

- Cada pieza del inventario (§5) entra por la parcela del requisito que la recibe, y la parcela cita la ruta y el commit de origen.
- Lo que el intake cambia se cambia en esa parcela, con la prueba que falla antes y pasa después.
- `Session` y el `SessionId` de `Localidad` y `RespuestaDeEncuesta` no pasan: la demo guardaba los datos por sesión del dispositivo, y acá las localidades son de la coordinación y la sesión es del emisor de cuentas.
- `infra/keycloak` pasa, porque el intake eligió Keycloak (intake §8). El realm se rehace con el `offline_access` de 180 días. No pasan las cuentas, las claves ni los certificados de la demo. El par propio del ejemplo (plan §5.3) es el de firma del contenido, y la CA de demostración queda sólo para el emulador local.
- `semilla/` no pasa, aunque el plan la nombra como material (§5.3). Es un binario de la demo, firmado con su clave: el índice y el paquete los genera la compilación del ejemplo y los firma su par propio, y la v1 entra por la fila de las definiciones.
- Dos cambios son propuestas K1 de la mesa, que confirma la parcela: `minutos` dice «por día» desde la v1; y el nombre sale de la definición y pasa, opcional y cifrado, al paso de consentimiento.
- `DefinicionValidator` y el motor de definiciones son del framework, y se consumen como paquete.

## 4. Consecuencias

- Los requisitos que reciben material lo citan en su §3 («Material de partida»).
- El primer sprint recorta parcelas sobre ese material. Ninguna parcela copia un archivo sin su requisito.

## 5. Inventario

Todo en UICascaron, etiqueta `antes-del-corte` (`648ef6c`).

| Pieza | Ruta | Líneas | Requisito que la recibe | Qué cambia |
|---|---|---|---|---|
| Reglas de la encuesta | `Demo/src/UICascaron.Core/Domain/Rules/EncuestaRules.cs` | 1-29 | REQ-REG-Rangos-De-La-Respuesta | Sale el nombre obligatorio (líneas 8-9 y 20-21) |
| Reglas de la localidad | `Demo/src/UICascaron.Core/Domain/Rules/LocalidadRules.cs` | 1-36 | REQ-REG-Datos-De-Localidad, REQ-REG-Localidad-Unica-Por-Provincia | La regla aplica el máximo de 60 (hoy sólo el mínimo, 18-19) y la provincia del catálogo (hoy cualquier texto, 21), con pruebas de 61 caracteres y de provincia fuera del catálogo |
| Catálogos | `Demo/src/UICascaron.Core/Domain/Catalogos.cs` | 1-51 | REQ-CAT-Provincias, REQ-CAT-Medios, REQ-CAT-Frecuencias, REQ-CAT-Motivos | Provincias: las siete de la demo (DEC-006) |
| Localidad | `Demo/src/UICascaron.Core/Domain/Entities/Localidad.cs` | 1-21 | REQ-ENT-Localidad | Sin `SessionId` |
| Respuesta | `Demo/src/UICascaron.Core/Domain/Entities/RespuestaDeEncuesta.cs` | 1-37 | REQ-ENT-Respuesta | Sin `SessionId`; suma el encuestador, la provincia (ADR-0002), la hora de llegada y los datos personales cifrados; el nombre es opcional |
| Sesión del dispositivo | `Demo/src/UICascaron.Core/Domain/Entities/Session.cs` | 1-12 | — | No pasa |
| Modelo de la encuesta | `Demo/src/UICascaron.Core/Application/Encuestas/EncuestaModel.cs` | 1-30 | REQ-HIS-Tomar-Encuesta | Sin el nombre obligatorio |
| Resumen | `Demo/src/UICascaron.Core/Application/Encuestas/ResumenDeEncuesta.cs` | 1-29 | REQ-HIS-Tomar-Encuesta (resumen, planteo D-7) | La fila «persona» (21) sin el nombre |
| Requisitos visibles | `Demo/src/UICascaron.Core/Application/Encuestas/EncuestaPolicy.cs` | 1-31 | REQ-REG-Requisito-Visible | Sin el del nombre |
| Caso de uso de la encuesta | `Demo/src/UICascaron.Core/Application/Encuestas/EncuestaService.cs` | 1-98 | REQ-HIS-Tomar-Encuesta | Sin la validación del nombre (22-28) ni el nombre en claro (83): los datos personales siguen REQ-REG-Datos-Personales, y la localidad va con su provincia (ADR-0002) |
| Modelo de la localidad | `Demo/src/UICascaron.Core/Application/Localidades/LocalidadModel.cs` | 1-27 | REQ-HIS-Localidades | Pasa al panel de control |
| Requisitos de la localidad | `Demo/src/UICascaron.Core/Application/Localidades/LocalidadPolicy.cs` | 1-25 | REQ-REG-Datos-De-Localidad | — |
| Caso de uso de las localidades | `Demo/src/UICascaron.Core/Application/Localidades/LocalidadService.cs` | 1-96 | REQ-HIS-Localidades | Pasa al panel de control; la baja es lógica (hoy borra, 68), para que el recontrol acepte una localidad que existía al tomar la respuesta (C04:20, REQ-REG-Recontrol-En-Servidor) |
| Abstracciones y resultado | `Demo/src/UICascaron.Core/Application/Abstractions/`, `Demo/src/UICascaron.Core/Application/Result.cs`, `Demo/src/UICascaron.Core/Application/DependencyInjection.cs` | — | Las parcelas de REQ-HIS-Tomar-Encuesta y REQ-HIS-Localidades | Sin `ISessionContext` |
| Pantalla de la encuesta | `Demo/src/UICascaron.Content/Pages/Encuesta.razor` | 1-208 | REQ-HIS-Tomar-Encuesta | Suma el consentimiento, los datos opcionales y la pregunta filtro (REQ-HIS-Consentimiento, REQ-REG-Repetidos-Por-Huella); el valor de la localidad lleva la provincia (139, ADR-0002) |
| Pantalla de inicio | `Demo/src/UICascaron.Content/Pages/Inicio.razor` | 1-101 | — | No pasa: quedó como pantalla de la PoC del framework (`f7fe5e4`). «Por enviar: N» y el botón de sincronizar son de REQ-HIS-Envio-Automatico y REQ-HIS-Forzar-Sincronizacion, sin material de partida |
| Pantalla de localidades | `Demo/src/UICascaron.Content/Pages/Localidades.razor` | 1-220 | REQ-HIS-Localidades | Pasa de la app al panel de control |
| Localidades por el puente | `Demo/src/UICascaron.Content/Bridge/LocalidadBridgeRepository.cs` | 1-94 | REQ-CON-Datos-De-Referencia | La app sólo lee lo que baja del servidor |
| Recorrido de la app | `Demo/src/UICascaron.Content/Testing/recorrido.mjs`, tramos de la encuesta y de las localidades | — | REQ-HIS-Tomar-Encuesta | Las localidades salen del recorrido de la app: van al del panel (REQ-HIS-Localidades) |
| Esquema y versiones del cuestionario | `Demo/definiciones/encuesta-movilidad/esquema.json`, `Demo/definiciones/encuesta-movilidad/v1.json`, `Demo/definiciones/encuesta-movilidad/v2.json` | 1-108, 1-167, 1-178 | REQ-CON-Definicion-Del-Cuestionario, REQ-ENT-Edicion | Edición propia: el nombre sale de la definición; `minutos` dice por día desde la v1; la pregunta `comentario` de la v2 no pasa. La v2 del ejemplo trae una opción nueva en una pregunta existente, que es la frontera de DT §2.1.5 (opción de la v2 con base N-1) |
| Semilla | `Demo/semilla/definiciones/encuesta-movilidad/v1.json`, `Demo/semilla/indice.json`, `Demo/semilla/indice.json.sig`, `Demo/semilla/paquetes/contenido-1.0.0.zip` | — | — | No pasa (§3): `indice.json.sig` es la firma con la clave de la demo; el índice y el paquete los genera la compilación del ejemplo |
| Emisor de cuentas | `Demo/infra/keycloak/keycloak.sh`, `Demo/infra/keycloak/realm-fc-demo.json` | 1-202, 1-88 | REQ-REG-Sesion-Sin-Senal, REQ-HIS-Encuestadores, REQ-ENT-Encuestador | Realm propio, sin los usuarios de la demo (56-87) y con registro cerrado; las altas, por la API de administración con clave provisoria; `offline_access` de 180 días sin uso y sin máximo absoluto; en el despliegue, modo `start` con base persistente y el ingreso por contraseña directa apagado, y el ensayo con clave sólo en local; el script sin dirección por defecto ni nombres de máquinas |
| Pruebas de reglas y casos de uso | `Demo/tests/UICascaron.Core.Tests/ReglasTests.cs`, `Demo/tests/UICascaron.Core.Tests/EncuestaServiceTests.cs`, `Demo/tests/UICascaron.Core.Tests/LocalidadServiceTests.cs`, `Demo/tests/UICascaron.Core.Tests/TestEnvironment.cs` | 1-58, 1-116, 1-102, — | Las parcelas de las reglas y de las historias que prueban | Sin las del nombre obligatorio |
| Pruebas de definiciones | `Demo/tests/UICascaron.Core.Tests/DefinicionTests.cs` (las dos que salieron en el corte 5/8), `Demo/tests/UICascaron.Gate.Tests/Definiciones/` | — | REQ-CON-Definicion-Del-Cuestionario | Las dos de `DefinicionTests`, adaptadas al nombre fuera de la definición. `Gate.Tests/Definiciones/` no se copia: la evolución de definiciones llega como librería con el pedido F1 al framework (DT §4) y queda como dependencia pendiente; de esa carpeta sólo se toma la v1 como caso de prueba |
