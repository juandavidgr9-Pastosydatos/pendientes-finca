# Pendientes Finca

App para anotar los pendientes de la finca durante el recorrido: arreglo u observación, potrero, responsable (David, Daniel, Eduard), fotos y ubicación GPS. Funciona sin señal una vez instalada en la pantalla de inicio del teléfono.

- **Anotar**: toma la ubicación del GPS o de la foto, sugiere el potrero según el mapa.
- **Pendientes**: filtrar por responsable, chulear lo hecho, PDF con fotos y enlace a Google Maps.
- **Mapa**: potreros de la finca (`potreros.json`, convertido del KML) sobre imagen satelital, con los pendientes marcados. "Guardar mapa sin señal" descarga la imagen de la finca.
- **Respaldo**: archivo .json con pendientes y fotos para guardar en Archivos o WhatsApp, e importarlo en otro teléfono.

Los datos quedan solo en el teléfono (IndexedDB); no se suben a ningún servidor.

Al cambiar archivos, sube la versión `V` en `sw.js` para que los teléfonos reciban la actualización.
