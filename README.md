# Revista GLOBAL — propuesta de portada

Maqueta estática (HTML, CSS y un poco de JS) de la nueva portada de revistaglobal.org.
Es la versión para VS Code del canvas de diseño.

## Cómo verla

1. Abre esta carpeta en VS Code (`File > Open Folder`).
2. Instala la extensión **Live Server** (Ritwick Dey) si no la tienes.
3. Clic derecho en `index.html` > **Open with Live Server**.

También funciona con cualquier servidor estático, por ejemplo `python3 -m http.server`.

## Estructura

```
index.html          Portada completa
css/style.css       Estilos, con variables de color y tipografía en :root
js/main.js          Carrusel de "Del archivo · Historia"
img/                Portada del N° 106, fotos de artículos y logos (SVG)
```

## Tipografía

Se cargan desde Adobe Fonts con el kit `tcf6llg` (proyecto "Revista Global"):

- **Adobe Caslon Pro** en los títulos grandes (`--fuente-titulo`).
- **Niveau Grotesk** en el cuerpo y los títulos menores (`--fuente-cuerpo`).
- Respaldo: Inter Tight (Google Fonts) y Georgia.

Si publicas la maqueta en un dominio (por ejemplo GitHub Pages) y las fuentes no cargan,
añade ese dominio en el kit, en Adobe Fonts > Web Projects > Revista Global > Domains.

## Colores

Azul `#024693`, azul oscuro `#012f63`, dorado `#D6AE00`, crema `#f4f1ea`.
Todos están como variables en `:root` de `css/style.css`.

## Pendiente

- Fechas de los números 106 y 100 (aparecen como `[Fecha]`).
- Portadas de los números de "Más números" (hoy son marcadores).
- Páginas internas: número, artículo, archivo y suscripción.
- Versión en WordPress sobre `funglode-base`.
