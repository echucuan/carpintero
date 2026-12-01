# Mueble del pasillo

App web para elegir entre seis propuestas de mueble de guardado para un nicho de pasillo (110 × 41–43 × 239–242 cm) y ver de cada una:

- **Modelo 3D** interactivo, con puertas y cajones que abren, vista interior y cotas.
- **Despiece**: lista de cortes con canto, acomodo en hojas de 122 × 244, alturas de armado y herrajes. Se puede descargar en CSV.
- **Manual de armado**: plano de perforación de cada pieza, bisagras, correderas, armado de cajones y pasos de ensamble con vista frontal.

| Opción | Nombre | Idea |
|---|---|---|
| A | Columna de servicio | Columna angosta para el burro a la izquierda, cuatro cajones de 85 cm y altillo con dos puertas |
| B | Alacena alta | Columna de piso a techo a la derecha para burro, mesa y limpieza |
| C | Gabinete y abatibles | Gabinete y cajonera abajo, columna a la derecha y altillo con abatibles |
| D | Cajonera completa | Dos cajones grandes, dos cajoneras de dos cajones y altillo con dos puertas |
| E | Cajonera y abatibles | La cajonera de D con el altillo de abatibles |
| F | Cajonera y cuatro puertas | La cajonera de D con el altillo en dos niveles y cuatro puertas |

Material: melamina blanca de 16 mm para el cuerpo y los frentes, 12 mm para las cajas de cajón y trasera de fibracel de 3 mm. Medidas en centímetros.

## Uso

Funciona sin servidor y sin internet: abre `index.html` en el navegador. Las tipografías se cargan de Google Fonts si hay conexión; sin ella se usan las del sistema.

Para publicarla con GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / root*.

La dirección guarda la opción y la pestaña, por ejemplo `index.html#C-manual`.

## Estructura

- `js/model.js`: genera piezas, barrenos, cajones, herrajes y pasos de cada opción a partir de su geometría.
- `js/pack.js`: acomoda las piezas en hojas (MaxRects con rotación).
- `js/render.js`: dibuja los planos en SVG y arma el despiece y el manual.
- `js/app.js`: selector, pestañas, impresión y descarga del CSV.
- `3d.html`: visor 3D (three.js r128, incluido en `vendor/` con su licencia MIT).

Revisa siempre las medidas en obra antes de cortar: el hueco no está a escuadra.
