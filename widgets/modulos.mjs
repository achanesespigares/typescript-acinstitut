// modulos.mjs · Quién necesita a quién, y en qué orden se preparan los archivos (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// El orden es el de Node (datos/modulos/*.json, los escribe herramientas/modulos.mjs).
// Directiva: {"archivo":"…","titulo":"…","etiqueta":"…","idea":"…","sitios":{"principal.ts":[180,30],…},   dónde va cada caja (en un lienzo de 360 de ancho)
//             "alto":230,"notas":["una por paso",…,"al final"]}
const ESTILOS = `
.mo{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.mo *{ box-sizing:border-box; } .mo p{ margin:0; }
.mo-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .mo-tit{ font:700 18px/1.2 var(--titulo); } .mo-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.mo-idea{ color:var(--sub); max-width:72ch; } .mo code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.mo-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.mo-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .mo-b:hover{ background:var(--suave); } .mo button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.mo-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .mo-b.prim:hover{ background:var(--oscuro); } .mo-b:disabled{ opacity:.35; cursor:default; } .mo-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .mo-b[hidden]{ display:none; } .mo-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.mo-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .mo-narr{ min-height:7.6em; } }
.mo-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .mo-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .mo-barra.vino{ background:var(--acento); } .mo-barra span:last-child{ font-weight:500; text-align:right; }
.mo-cod{ margin:0; padding:9px 12px; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; white-space:pre; } .mo-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:1px 2px; margin:0 -2px; }.mo-escena{ display:grid; gap:12px; align-items:start; } .mo-cod{ padding:6px 0; } .mo-cod > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .mo-cod i{ display:inline-block; width:2ch; margin-right:12px; text-align:right; color:var(--banda); font-style:normal; }
.mo-sal{ border-top:2px solid var(--tinta); padding:8px 12px; font:500 13.5px/1.6 var(--mono); } .mo-sal h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .mo-sal p{ min-height:1.6em; overflow-wrap:anywhere; } .mo-sal .aun{ visibility:hidden; } .mo-sal small{ font:500 12.5px var(--mono); color:var(--banda); margin-right:8px; }
.mo-cod .va{ background:color-mix(in srgb,var(--acento) 20%,#fff); box-shadow:inset 4px 0 0 var(--acento); }
.mo-escena{ grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); } @container (max-width:640px){ .mo-escena{ grid-template-columns:minmax(0,1fr); } .mo-mapa{ order:-1; } } .mo-cod .mal{ background:var(--acento); color:#fff; } .mo-cod .mal i{ color:#fff; } .mo-cod{ min-height:var(--al); }
.mo svg{ display:block; width:100%; height:auto; padding:6px; } .mo svg text{ font:600 13px var(--mono); fill:var(--tinta); } .mo svg .st{ font:500 11.5px var(--titulo); fill:var(--banda); } .mo svg rect{ fill:#fff; stroke:var(--filete); stroke-width:1.5; } .mo svg .abierto rect{ stroke:var(--tinta); } .mo svg .listo rect{ fill:var(--acento); stroke:var(--acento); } .mo svg .listo text{ fill:#fff; } .mo svg .ahora rect{ stroke:var(--acento); stroke-width:3.5; } .mo svg .cerrado text{ fill:var(--banda); }
.mo svg path{ fill:none; stroke:var(--filete); stroke-width:1.6; } .mo svg path.on{ stroke:var(--tinta); } .mo svg path.tipo{ stroke-dasharray:4 4; } .mo-sal p.mal{ color:var(--acento); font-weight:600; }
.mo:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .mo:fullscreen .mo-tit{ font-size:26px; } .mo:fullscreen .mo-cod{ font-size:20px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();

function monta(D, C, el) {
  const P = [...D.pasos, { e: "fin", f: D.entrada, sal: D.salida.length }], ULT = P.length - 1, AN = 116, AL = 46, max = Math.max(...Object.values(D.archivos).map(a => a.codigo.length)); let k = MEMO.get(C.archivo) || 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="mo" tabindex="-1"><div class="mo-cab"><span class="mo-tit"></span><span class="mo-etq"></span></div><p class="mo-idea"></p>' +
    '<div class="mo-fila"><button type="button" class="mo-b mo-atras" aria-label="Paso anterior">◀</button><button type="button" class="mo-b prim mo-sigue">Paso ▶</button><button type="button" class="mo-b mo-proy" title="Pantalla completa, para clase">Proyectar</button><span class="mo-cuenta"></span></div><p class="mo-narr" aria-live="polite"></p><div class="mo-escena"></div></div>';
  const q = s => el.querySelector(s), raiz = q(".mo");
  q(".mo-tit").textContent = C.titulo || ""; q(".mo-etq").textContent = C.etiqueta || ""; q(".mo-idea").innerHTML = md(C.idea || "");
  raiz.style.setProperty("--al", max * 1.75 * 13.5 + 14 + "px");
  function mapa() {
    const ab = new Set(), li = new Set(); P.slice(0, k + 1).forEach((p, i) => { if (p.e === "abre") ab.add(p.f); if (p.e === "prepara" && p.listo && (i < k || p === P[k])) li.add(p.f); }); const S = C.sitios, p = P[k];
    let f = ""; for (const [a, x] of Object.entries(D.archivos)) for (const i of x.importa) { const [x1, y1] = S[a], [x2, y2] = S[i.de], ida = y2 > y1, m = D.archivos[i.de].importa.some(z => z.de === a) ? (ida ? -26 : 26) : 0, iy = ida ? y1 + AL : y1, fy = ida ? y2 - 5 : y2 + AL + 5, lado = y1 === y2;
      f += lado ? `<path class="${ab.has(a) ? "on" : ""}${i.solo ? " tipo" : ""}" marker-end="url(#mo-p)" d="M${x1 > x2 ? x1 - AN / 2 : x1 + AN / 2} ${y1 + AL / 2} L${x1 > x2 ? x2 + AN / 2 + 6 : x2 - AN / 2 - 6} ${y2 + AL / 2}"/>` : `<path class="${ab.has(a) ? "on" : ""}${i.solo ? " tipo" : ""}" marker-end="url(#mo-p)" d="M${x1 + m} ${iy} L${x2 + m} ${fy}"/>`; }
    const cajas = Object.keys(D.archivos).map(a => { const [x, y] = S[a], c = li.has(a) ? "listo" : ab.has(a) ? "abierto" : "cerrado", t = p.error && p.f === a ? "se rompe" : li.has(a) ? "listo" : ab.has(a) ? "leído, espera" : "sin abrir"; return `<g class="${c}${p.f === a && p.e !== "fin" ? " ahora" : ""}"><rect x="${x - AN / 2}" y="${y}" width="${AN}" height="${AL}" rx="5"/><text x="${x}" y="${y + 20}" text-anchor="middle">${esc(a)}</text><text class="st" x="${x}" y="${y + 36}" text-anchor="middle">${t}</text></g>`; }).join("");
    return `<svg viewBox="0 0 360 ${C.alto}" role="img" aria-label="Qué archivo importa a cuál"><defs><marker id="mo-p" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" style="fill:var(--tinta);stroke:none"/></marker></defs>${f}${cajas}</svg>`;
  }
  function pinta() {
    const p = P[k], a = D.archivos[p.f], n = P.slice(0, k + 1).reduce((m, x) => Math.max(m, x.sal || 0), 0); q(".mo-narr").innerHTML = md((C.notas || [])[k] || "");
    const marca = l => p.error && l === p.linea ? "mal" : (p.e === "abre" || p.e === "ya") && /^import /.test(p.e === "ya" ? D.archivos[p.desde].codigo[l - 1] : a.codigo[l - 1]) && (p.e !== "ya" || D.archivos[p.desde].codigo[l - 1].includes(p.f)) ? "va" : "", ver = p.e === "ya" ? p.desde : p.f;
    q(".mo-escena").innerHTML = '<div class="mo-caja"><div class="mo-barra"><span>' + esc(ver) + "</span><span>" + ({ abre: "se abre y se lee", ya: "sigue leyéndose", prepara: "se ejecuta", fin: "final" })[p.e] + '</span></div><pre class="mo-cod" tabindex="0">' + D.archivos[ver].codigo.map((l, i) => '<span class="' + marca(i + 1) + '"><i>' + (i + 1) + "</i>" + (esc(l) || " ") + "</span>").join("") + '</pre></div><div class="mo-caja mo-mapa"><div class="mo-barra vino"><span>Quién necesita a quién</span><span>' + (k >= D.pasos.findIndex(x => x.e === "prepara") ? "ejecutar" : "abrir") + "</span></div>" + mapa() + '<div class="mo-sal"><h6>Lo que escribe</h6>' + D.salida.map((x, i) => '<p class="' + (i < n ? "" : "aun") + (/^\w*Error/.test(x) ? " mal" : "") + '">' + esc(x) + "</p>").join("") + "</div></div>";
    q(".mo-cuenta").textContent = "Paso " + (k + 1) + " de " + (ULT + 1); q(".mo-atras").disabled = k === 0; q(".mo-sigue").disabled = k === ULT; MEMO.set(C.archivo, k);
  }
  q(".mo-sigue").addEventListener("click", () => { if (k < ULT) k++; pinta(); }); q(".mo-atras").addEventListener("click", () => { if (k) k--; pinta(); });
  const proy = q(".mo-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input")) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".mo-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".mo-atras").click(); } });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "titulo", "etiqueta", "idea", "sitios", "alto", "notas"].map(n => [n, model.get(n)]));
  if (DATOS.has(C.archivo)) return monta(DATOS.get(C.archivo), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + C.archivo, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(C.archivo, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
