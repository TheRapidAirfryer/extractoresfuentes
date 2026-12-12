/* Extractores Fuentes — prototipo de rediseño
   Encabezado, pie, catálogo y formulario de cotización compartidos por todas las páginas. */

const SITE = {
  tel: "+504 9639-2653",
  telHref: "tel:+50496392653",
  telOficina: "+504 2551-3826 / 2551-3382",
  wa: "50496392653",
  email: "ventas@extractoresfuentes.com",
  direccion: "Boulevard del Norte, salida a Puerto Cortés, Col. Los Álamos, contiguo al puente Río Blanco, San Pedro Sula, Honduras",
  horario: "Lunes a viernes 8:00 a.m. – 5:00 p.m. · Sábado 8:00 a.m. – 12:00 m.",
  logo: "https://extractoresfuentes.com/wp-content/uploads/2021/11/20211104-Logo-Extractores-Fuentes-350.png",
  facebook: "https://www.facebook.com/fabricadeextractoresfuentes",
  instagram: "https://www.instagram.com/fabricadeextractoresfuentes/",
  tiktok: "https://www.tiktok.com/@extractoresfuentes",
};

const IMG = (p) => `https://extractoresfuentes.com/wp-content/uploads/${p}`;

const CATEGORIAS = {
  eolicos: "Eólicos y turbinas",
  pared: "Extractores de pared",
  techo: "Tipo hongo y bastón",
  blowers: "Blowers y ventiladores",
  ductos: "Ductos y chimeneas",
  cocina: "Cocina y acero inoxidable",
};

const PRODUCTOS = [
  { id: "turbina-especial", nombre: "Extractor tipo turbina especial", cat: "eolicos", img: IMG("2014/12/extractor-tipo-turbina5.jpg"), desc: "Acero inoxidable con motor libre, tipo industrial, de todo tamaño. Resistente a vapores de alta temperatura.", sectores: ["Industria", "Restaurantes"] },
  { id: "eolico-galvanizado", nombre: "Extractor atmosférico de lámina galvanizada", cat: "eolicos", img: IMG("2014/05/extractor-eolico1.jpg"), desc: "Funciona con el viento, sin consumo eléctrico. Ideal para naves y bodegas.", sectores: ["Industria", "Construcción"] },
  { id: "eolico-aluminio", nombre: "Extractor atmosférico de aluminio", cat: "eolicos", img: IMG("2014/12/extractor-eolico-aluminio2.jpg"), desc: "Silencioso y sin consumo eléctrico, en medidas estándar de 18 y 24 pulgadas.", sectores: ["Construcción", "Hoteles"] },
  { id: "turbinas", nombre: "Turbinas", cat: "eolicos", img: IMG("2014/04/turbina1.jpg"), desc: "Turbinas de extracción en varios diámetros para techos industriales y comerciales.", sectores: ["Industria"] },
  { id: "pared", nombre: "Extractor de pared", cat: "pared", img: IMG("2014/12/extractor-pared41.jpg"), desc: "Excelente para ventilar bodegas y todo tipo de edificaciones.", sectores: ["Industria", "Construcción"] },
  { id: "pared-inox", nombre: "Extractor de pared en acero inoxidable", cat: "pared", img: IMG("2015/01/ventiladora-acero-inox3-big.jpg"), desc: "Lámina de acero inoxidable legítimo, en todos los tamaños.", sectores: ["Restaurantes", "Hoteles"] },
  { id: "hongo", nombre: "Extractor de techo tipo hongo", cat: "techo", img: IMG("2014/12/extractor-tipo-hongo2.jpg"), desc: "Para sacar el calor en panaderías, maquilas y bodegas. Varios tamaños.", sectores: ["Industria", "Restaurantes"] },
  { id: "hongo-pequeno", nombre: "Extractor tipo hongo pequeño", cat: "techo", img: IMG("2014/12/ext-tipo-hongo2.jpg"), desc: "Versión compacta para locales comerciales y residencias.", sectores: ["Construcción"] },
  { id: "baston", nombre: "Extractor tipo bastón", cat: "techo", img: IMG("2014/12/extractor-tipo-baston.jpg"), desc: "Ventilación sencilla y durable para empresas o residencias.", sectores: ["Construcción"] },
  { id: "blowers", nombre: "Blowers metálicos", cat: "blowers", img: IMG("2014/12/blowers7.jpg"), desc: "Construcción resistente y funcionamiento sin recalentamiento.", sectores: ["Industria"] },
  { id: "ventiladora", nombre: "Ventiladora industrial", cat: "blowers", img: IMG("2014/12/ventiladora1.jpg"), desc: "Movimiento de aire de alto caudal para plantas y bodegas.", sectores: ["Industria"] },
  { id: "rodos", nombre: "Ventilador con rodos y protección", cat: "blowers", img: IMG("2014/12/ventilador-con-proteccion.jpg"), desc: "Portátil, con rejilla de protección. Hecho a la medida.", sectores: ["Industria", "Construcción"] },
  { id: "ductos", nombre: "Ductos industriales", cat: "ductos", img: IMG("2014/12/ducto-industrial7.jpg"), desc: "Diseño, fabricación y montaje para industria textil, química, papelera y más.", sectores: ["Industria"] },
  { id: "chimeneas", nombre: "Chimeneas", cat: "ductos", img: IMG("2014/12/chimeneas1.jpg"), desc: "Chimeneas metálicas para cocinas industriales, calderas y hornos.", sectores: ["Industria", "Restaurantes"] },
  { id: "campana", nombre: "Campana especial de cocina", cat: "cocina", img: IMG("2015/01/campana-cocina-especial7.jpg"), desc: "Acero inoxidable, a la medida, fácil de limpiar y de larga duración.", sectores: ["Restaurantes", "Hoteles"] },
  { id: "extractor-cocina", nombre: "Extractores de cocina", cat: "cocina", img: IMG("2014/04/extractor-cocina2.jpg"), desc: "Extracción de humo, grasa y calor para cocinas comerciales.", sectores: ["Restaurantes", "Hoteles"] },
  { id: "deposito", nombre: "Depósito para alimentos", cat: "cocina", img: IMG("2015/01/deposito-alimentos.jpg"), desc: "Equipo en acero inoxidable para manejo y almacenamiento de alimentos.", sectores: ["Restaurantes", "Industria"] },
];

const ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.3-8.5z"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
};

const waLink = (msg) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`;

function renderHeader() {
  const current = document.body.dataset.page;
  const links = [
    ["index.html", "Inicio", "inicio"],
    ["productos.html", "Productos", "productos"],
    ["index.html#servicios", "Servicios", "servicios"],
    ["index.html#sectores", "Sectores", "sectores"],
    ["nosotros.html", "Nosotros", "nosotros"],
    ["contacto.html", "Contacto", "contacto"],
  ];
  const nav = links
    .map(([href, label, key]) => `<a href="${href}"${key === current ? ' aria-current="page"' : ""}>${label}</a>`)
    .join("");
  document.getElementById("site-header").innerHTML = `
    <div class="proto-bar">Propuesta de diseño · prototipo para revisión del cliente</div>
    <div class="topbar"><div class="container">
      <span>${SITE.horario}</span>
      <span><a href="mailto:${SITE.email}">${SITE.email}</a> · Planta: ${SITE.telOficina}</span>
    </div></div>
    <header class="header"><div class="container">
      <a class="logo" href="index.html" aria-label="Inicio"><img src="${SITE.logo}" alt="Fábrica de Extractores Fuentes" width="139" height="52"></a>
      <nav class="nav" id="nav" aria-label="Principal">${nav}</nav>
      <div class="header-cta">
        <a class="header-tel" href="${SITE.telHref}">${SITE.tel}</a>
        <a class="btn btn--rojo" href="cotizar.html">Cotizar</a>
        <button class="menu-btn" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
      </div>
    </div></header>`;
  const btn = document.querySelector(".menu-btn");
  const navEl = document.getElementById("nav");
  btn.addEventListener("click", () => {
    const open = navEl.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

function renderFooter() {
  const msg = document.body.dataset.wa || "Hola, quiero cotizar un extractor.";
  document.getElementById("site-footer").innerHTML = `
    <footer class="footer"><div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-logo" href="index.html"><img src="${SITE.logo}" alt="Fábrica de Extractores Fuentes"></a>
          <p>Fabricación, instalación y reparación de extractores y sistemas de ventilación desde San Pedro Sula para Honduras y Centroamérica.</p>
        </div>
        <div><h4>Productos</h4><ul>
          ${Object.entries(CATEGORIAS).map(([k, v]) => `<li><a href="productos.html?cat=${k}">${v}</a></li>`).join("")}
        </ul></div>
        <div><h4>Empresa</h4><ul>
          <li><a href="nosotros.html">Nosotros</a></li>
          <li><a href="index.html#servicios">Servicios</a></li>
          <li><a href="index.html#proyectos">Proyectos</a></li>
          <li><a href="cotizar.html">Cotizar</a></li>
          <li><a href="contacto.html">Contacto</a></li>
        </ul></div>
        <div><h4>Contacto</h4><ul>
          <li><a href="${SITE.telHref}">${SITE.tel}</a></li>
          <li>Planta: ${SITE.telOficina}</li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li>${SITE.direccion}</li>
          <li>${[["Facebook", SITE.facebook], ["Instagram", SITE.instagram], ["TikTok", SITE.tiktok]].filter(([, u]) => u).map(([n, u]) => `<a href="${u}" rel="noopener" target="_blank">${n}</a>`).join(" · ")}</li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Fábrica de Extractores Fuentes. Todos los derechos reservados.</span>
        <span><a href="#">Política de privacidad</a></span>
      </div>
    </div></footer>
    <a class="wa-float" href="${waLink(msg)}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${ICON.wa}</a>
    <nav class="mobile-bar" aria-label="Acciones rápidas">
      <a href="${SITE.telHref}">${ICON.phone}Llamar</a>
      <a class="wa" href="${waLink(msg)}" target="_blank" rel="noopener">${ICON.wa}WhatsApp</a>
      <a class="cot" href="cotizar.html">${ICON.quote}Cotizar</a>
    </nav>`;
}

function productCard(p) {
  return `
    <article class="card">
      <a class="card-img" href="producto.html?id=${p.id}"><img src="${p.img}" alt="${p.nombre}" loading="lazy" onerror="this.remove()"></a>
      <div class="card-body">
        <span class="tag">${CATEGORIAS[p.cat]}</span>
        <h3>${p.nombre}</h3>
        <p>${p.desc}</p>
        <a class="card-link" href="producto.html?id=${p.id}">Ver detalles →</a>
      </div>
    </article>`;
}

function renderFeatured(el) {
  const ids = el.dataset.ids.split(",");
  el.innerHTML = ids.map((id) => productCard(PRODUCTOS.find((p) => p.id === id))).join("");
}

function renderCatalog() {
  const grid = document.getElementById("catalogo");
  const filters = document.getElementById("filtros");
  const params = new URLSearchParams(location.search);
  let active = params.get("cat") || "todos";
  const cats = [["todos", "Todos"], ...Object.entries(CATEGORIAS)];
  const draw = () => {
    filters.innerHTML = cats
      .map(([k, v]) => `<button class="chip" data-cat="${k}" aria-pressed="${k === active}">${v}</button>`)
      .join("");
    const list = active === "todos" ? PRODUCTOS : PRODUCTOS.filter((p) => p.cat === active);
    grid.innerHTML = list.map(productCard).join("");
    document.getElementById("conteo").textContent = `${list.length} productos`;
  };
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.cat;
    history.replaceState(null, "", active === "todos" ? "productos.html" : `productos.html?cat=${active}`);
    draw();
  });
  draw();
}

function renderProduct() {
  const id = new URLSearchParams(location.search).get("id") || "turbina-especial";
  const p = PRODUCTOS.find((x) => x.id === id) || PRODUCTOS[0];
  document.title = `${p.nombre} | Extractores Fuentes`;
  const relacionados = PRODUCTOS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 3);
  const extra = PRODUCTOS.filter((x) => x.id !== p.id).slice(0, 3);
  const thumbs = [p, ...relacionados.length ? relacionados : extra].slice(0, 4);
  const msg = `Hola, quiero cotizar: ${p.nombre}.`;
  document.body.dataset.wa = msg;
  document.getElementById("producto").innerHTML = `
    <div>
      <div class="gallery-main"><img id="foto" src="${p.img}" alt="${p.nombre}"></div>
      <div class="gallery-thumbs">
        ${thumbs.map((t, i) => `<button data-src="${t.img}" aria-current="${i === 0}" aria-label="Ver foto ${i + 1}"><img src="${t.img}" alt=""></button>`).join("")}
      </div>
    </div>
    <div>
      <span class="tag">${CATEGORIAS[p.cat]}</span>
      <h1 style="font-size:clamp(1.9rem,3.4vw,2.6rem)">${p.nombre}</h1>
      <p class="lead">${p.desc} Fabricado en nuestra planta de San Pedro Sula, a la medida de su proyecto.</p>
      <div class="chips-static">${p.sectores.map((s) => `<span class="tag">${s}</span>`).join("")}</div>
      <table class="specs">
        <tr><th>Materiales</th><td>Acero inoxidable, lámina galvanizada o aluminio, según el modelo</td></tr>
        <tr><th>Medidas disponibles</th><td>Medidas estándar y fabricación a la medida</td></tr>
        <tr><th>Accionamiento</th><td>Eólico o con motor eléctrico, según la aplicación</td></tr>
        <tr><th>Caudal de aire</th><td>Se calcula según el área y el uso del espacio</td></tr>
        <tr><th>Instalación</th><td>Honduras y Centroamérica, con personal técnico propio</td></tr>
        <tr><th>Garantía</th><td>Consulte las condiciones con un asesor</td></tr>
      </table>
      <div class="product-actions">
        <a class="btn btn--wa" href="${waLink(msg)}" target="_blank" rel="noopener">${ICON.wa} Cotizar por WhatsApp</a>
        <a class="btn btn--linea" href="cotizar.html?producto=${encodeURIComponent(p.nombre)}">Formulario de cotización</a>
      </div>
      <p style="margin-top:18px;font-size:.92rem;color:var(--acero-500)">📄 Ficha técnica en PDF (disponible en el sitio final)</p>
    </div>`;
  document.querySelector(".gallery-thumbs").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    document.getElementById("foto").src = b.dataset.src;
    document.querySelectorAll(".gallery-thumbs button").forEach((x) => x.setAttribute("aria-current", String(x === b)));
  });
  document.getElementById("bc-nombre").textContent = p.nombre;
  document.getElementById("relacionados").innerHTML = (relacionados.length ? relacionados : extra).map(productCard).join("");
}

function initQuoteForm() {
  const form = document.getElementById("cotizacion");
  if (!form) return;
  const steps = [...form.querySelectorAll(".form-step")];
  const bars = [...document.querySelectorAll(".progress span")];
  let i = 0;
  const prod = new URLSearchParams(location.search).get("producto");
  if (prod) form.querySelector("[name=detalle]").value = `Me interesa: ${prod}. `;
  const show = () => {
    steps.forEach((s, n) => s.classList.toggle("active", n === i));
    bars.forEach((b, n) => b.classList.toggle("on", n <= i));
  };
  form.addEventListener("click", (e) => {
    if (e.target.matches("[data-next]")) {
      const required = [...steps[i].querySelectorAll("[required]")];
      const invalid = required.find((f) => !f.checkValidity());
      if (invalid) { invalid.reportValidity(); return; }
      i = Math.min(i + 1, steps.length - 1); show();
    }
    if (e.target.matches("[data-prev]")) { i = Math.max(i - 1, 0); show(); }
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const resumen = `Hola, solicito cotización.\nNecesidad: ${d.get("necesidad") || "-"}\nSector: ${d.get("sector") || "-"}\nDetalle: ${d.get("detalle") || "-"}\nUbicación: ${d.get("ciudad") || "-"}\nNombre: ${d.get("nombre")} · Tel: ${d.get("telefono")}`;
    form.innerHTML = `
      <div class="success">
        <h2>¡Gracias, ${d.get("nombre").split(" ")[0]}!</h2>
        <p class="lead" style="margin-inline:auto">Recibimos su solicitud. Un asesor le contactará en horario hábil. Si desea una respuesta más rápida, envíela también por WhatsApp.</p>
        <a class="btn btn--wa" href="${waLink(resumen)}" target="_blank" rel="noopener">${ICON.wa} Enviar por WhatsApp</a>
        <p style="margin-top:16px;font-size:.85rem;color:var(--acero-500)">Prototipo: en el sitio final este formulario enviará un correo a ventas y registrará la conversión.</p>
      </div>`;
  });
  show();
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("producto")) renderProduct();
  renderHeader();
  renderFooter();
  document.querySelectorAll("[data-ids]").forEach(renderFeatured);
  if (document.getElementById("catalogo")) renderCatalog();
  initQuoteForm();
  document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waLink(a.dataset.wa)));
  document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = ICON[el.dataset.icon] + el.innerHTML));
});
