---
cdd_version: 0.15.8         # primer «## X.Y.Z» del CHANGELOG de IA.CDD
cdd_commit: 0aca7c4        # git -C <FW> rev-parse --short HEAD
producto: EMU              # prefijo de las parcelas
complementario: ../EncuestaMovilidadUrbana.Documentacion   # relativa al principal; vacío = hermano <Producto>.Documentacion
inputs: versionados        # versionados | custodiados (INPUTs del dueño; cdd.py arraigo U8/U9)
esqueleto: nuevo           # manda sobre el criterio de cdd.py esqueleto
conocimientos:             # alias del catálogo, desnudo; «Alias@complementario» si vive en <COM>/Conocimiento/
  - Panel-Estructura
  - Plantilla-Maqueta-HTML
consulta:                  # de IA.Knowledge.Base, seguidos sin importarlos: «Alias@IA.Knowledge.Base <versión> <commit>»; ni del catálogo ni de conocimientos:, una vez por alias
  - Template-HTML-Sistema-De-Diseno-V2@IA.Knowledge.Base 3.2 9dbc42f
  - Template-HTML-Panel-De-Control@IA.Knowledge.Base 4.0 9dbc42f
  - Template-HTML-Panel-De-Control-Recorridos@IA.Knowledge.Base 3.1 9dbc42f
  - Juicio-De-Interfaces-En-Navegador-Real@IA.Knowledge.Base 1.0 9dbc42f
  - Red-Movil-Problematica@IA.Knowledge.Base 2.0 9dbc42f
estilo: Estilo-Web         # alias del conocimiento de Clase estilo, si hay web o maqueta
ajustes:                   # sólo suma | especializa; sustituye hace fallar «cdd.py ancla»
  -
estructura:                # globs sin dominio que cualquier parcela puede tocar (la compuerta avisa)
  - cdd/cdd.lock.md
  - '*.sln'
  - '**/*.csproj'
  - README.md
  - .gitignore
  - .github/workflows/cdd.yml   # la CI copiada de CDD/Templates/ci/cdd.yml
  - AGENTS.md
  - LICENSE
  - .github/workflows/compuerta.yml   # la compuerta de este repo (DEC-002)
requiere_maqueta: true
# migracion_hacia: X.Y.Z  # sólo si una migración quedó a medias (07-Migrar.md §6); se borra al completarla
# migracion_pendientes:
#   - {ruta: <archivo>, falta: <qué>, porque: <por qué no se pudo sin inventar>}
# migracion_diferida: {hasta: SPR-NN, motivo: <por qué no se migra ahora>}  # ADR-0029: «lock vencido» pasa a aviso
#                     hasta la Review firmada de SPR-NN o hasta que 02 planifique el sprint siguiente
---
# Lock de IA.CDD

Fija la versión de la norma con la que se gobierna este producto. No contiene reglas.
