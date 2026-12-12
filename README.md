# Extractores Fuentes — Prototipo de rediseño web

Prototipo navegable de la propuesta de rediseño para **Fábrica de Extractores Fuentes** (San Pedro Sula, Honduras).
Sitio estático (HTML + CSS + JavaScript), sin dependencias ni paso de compilación.

## Páginas

| Página | Archivo | Qué muestra |
|---|---|---|
| Inicio | `index.html` | Portada con propuesta de valor, franja de confianza, productos, servicios, sectores, proceso, proyectos, testimonios y llamado a cotizar |
| Catálogo | `productos.html` | Catálogo con filtros por categoría (`?cat=eolicos`, `pared`, `techo`, `blowers`, `ductos`, `cocina`) |
| Ficha de producto | `producto.html?id=…` | Galería, especificaciones, botón de WhatsApp con mensaje del producto y relacionados |
| Cotizar | `cotizar.html` | Formulario en 3 pasos que termina en un resumen enviable por WhatsApp |
| Nosotros | `nosotros.html` | Historia, filosofía, hitos y clientes |
| Contacto | `contacto.html` | Teléfonos, correo, dirección, horario y mapa |

Los datos de productos, teléfonos y textos compartidos están en `assets/app.js`; los estilos en `assets/styles.css`.

## Ver el sitio en local

Requisitos: [Node.js](https://nodejs.org) 18 o más reciente (incluye npm) y [Git](https://git-scm.com).

```cmd
git clone https://github.com/TheRapidAirfryer/extractoresfuentes.git
cd extractoresfuentes
npm install
npm run dev
```

Abre http://localhost:3000 en el navegador. Para detener el servidor, presiona `Ctrl + C` en la consola.

## Publicar en Vercel

1. Entra a [vercel.com/new](https://vercel.com/new) e importa este repositorio.
2. Framework preset: **Other**. No hace falta comando de build ni directorio de salida.
3. Deploy. Cada `git push` a `main` vuelve a publicar.

## Notas del prototipo

- Las fotos se cargan desde el sitio actual (`extractoresfuentes.com/wp-content/uploads/…`). En el sitio final se reemplazarán por fotos profesionales optimizadas.
- Los textos entre corchetes, como `[Nombre]` o `[Año]`, son **datos por confirmar con el cliente** (testimonios, logos, hitos). En el código llevan la clase `placeholder`.
- El sitio tiene `noindex` para que Google no lo indexe mientras es una propuesta.
- El formulario de cotización no envía correos todavía; al final ofrece enviar el resumen por WhatsApp.
