// maquina.mjs · Un tipo que se calcula: las piezas pasan de una en una por la regla (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// No calcula ningún tipo: enseña lo que contestó el compilador (datos/calculos/*.json, los escribe herramientas/calcula.mjs).
// Directiva: {"archivo":"datos/calculos/12-condicionales-1.json","titulo":"…","etiqueta":"…","idea":"…",
//             "notas":{"0":"antes de empezar","1":"la primera pieza",…,"fin":"todo junto"},
//             "trampas":["unknown"]}                                      respuestas falsas de más, para el modo «Predicción»
const ESTILOS = `
.mq{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.mq *{ box-sizing:border-box; } .mq p{ margin:0; }
.mq-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .mq-tit{ font:700 18px/1.2 var(--titulo); } .mq-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.mq-idea{ color:var(--sub); max-width:72ch; } .mq code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.mq-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.mq-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .mq-b:hover{ background:var(--suave); } .mq button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.mq-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .mq-b.prim:hover{ background:var(--oscuro); } .mq-b:disabled{ opacity:.35; cursor:default; } .mq-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .mq-b[hidden]{ display:none; } .mq-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.mq-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .mq-narr{ min-height:7.6em; } }
.mq-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .mq-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .mq-barra.vino{ background:var(--acento); } .mq-barra span:last-child{ font-weight:500; text-align:right; }
.mq-cod{ margin:0; padding:9px 12px; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; white-space:pre; } .mq-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:1px 2px; margin:0 -2px; }
.mq-escena{ display:flex; flex-direction:column; gap:12px; }
.mq-r{ display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr); gap:4px 14px; align-items:center; padding:9px 12px; } .mq-r + .mq-r{ border-top:1px solid var(--fila); } .mq-r.tres{ grid-template-columns:minmax(0,1fr) 24px minmax(0,1.1fr); }
.mq-r.cabeza{ padding:7px 12px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .mq-r.va{ background:var(--suave); box-shadow:inset 4px 0 0 var(--acento); }
.mq-t{ font:500 13.5px/1.5 var(--mono); overflow-wrap:anywhere; } .mq-r.luego .mq-t.entra{ color:var(--banda); } .mq-r.luego .oculto{ visibility:hidden; }
.mq-sale{ font:600 13.5px/1.45 var(--mono); overflow-wrap:anywhere; display:inline-block; border:2px solid var(--acento); background:var(--acento); color:#fff; border-radius:5px; padding:5px 10px; } .mq-sale.nada{ background:var(--fondo); color:var(--banda); border:1.5px dashed var(--filete); } .mq-sale.mal{ background:#fff; color:var(--acento); }
.mq-medio b{ font-weight:600; color:var(--acento); } .mq-medio .si, .mq-medio .no{ font:600 13.5px/1.5 var(--titulo); } .mq-medio .no{ color:var(--banda); } .mq-medio .fl{ color:var(--banda); font-size:18px; }
.mq-r .orig{ grid-column:1/-1; font:500 12.5px/1.5 var(--mono); color:var(--sub); overflow-wrap:anywhere; }
.mq-ops{ display:flex; flex-wrap:wrap; gap:6px; } .mq-op{ font:600 13px/1.4 var(--mono); background:#fff; color:var(--acento); border:2px solid var(--acento); border-radius:5px; padding:6px 9px; cursor:pointer; text-align:left; overflow-wrap:anywhere; } .mq-op:hover{ background:var(--suave); }
.mq-total{ border-top:2px solid var(--tinta); padding:9px 12px; } .mq-total h6{ margin:0 0 4px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .mq-total .mq-t{ font-weight:600; } .mq-total.aun .mq-t{ visibility:hidden; }
@container (max-width:560px){ .mq-r, .mq-r.tres{ grid-template-columns:minmax(0,1fr); } .mq-r.cabeza{ display:none; } .mq-medio .fl{ display:none; } .mq-medio:has(.fl){ display:none; } }
.mq:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .mq:fullscreen .mq-tit{ font-size:26px; } .mq:fullscreen :is(.mq-cod,.mq-t,.mq-sale,.mq-op,.si,.no){ font-size:20px; } .mq:fullscreen .mq-r{ padding:14px 18px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const CABEZAS = { llamadas: ["La llamada", "Los huecos", "Lo que devuelve"], union: ["Entra", "¿Cabe?", "Sale"], objeto: ["El campo que entra", "", "El campo que sale"], pasos: ["Lo que escribes", "", "Lo que es"] };
const MEMO = new Map(), DATOS = new Map();
const rotulo = p => p.error ? "no compila" : p.sale === null ? "nada" : p.sale;

function monta(D, C, el) {
  const N = D.piezas.length, ULT = N + (D.total ? 1 : 0), OPS = [...new Set([...D.piezas.map(rotulo), ...(C.trampas || [])])].sort();
  let { k, pred } = MEMO.get(C.archivo) || { k: 0, pred: false }, tapado = false, dicho = null;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="mq" tabindex="-1"><div class="mq-cab"><span class="mq-tit"></span><span class="mq-etq"></span></div><p class="mq-idea"></p>' +
    '<div class="mq-fila"><button type="button" class="mq-b mq-atras" aria-label="Paso anterior">◀</button><button type="button" class="mq-b prim mq-sigue">Paso ▶</button><button type="button" class="mq-b mq-pred" aria-pressed="false" title="Di tú qué sale antes de verlo">Predicción</button><button type="button" class="mq-b mq-proy" title="Pantalla completa, para clase">Proyectar</button><span class="mq-cuenta"></span></div><p class="mq-narr" aria-live="polite"></p><div class="mq-escena"></div></div>';
  const q = s => el.querySelector(s), raiz = q(".mq");
  q(".mq-tit").textContent = C.titulo || ""; q(".mq-etq").textContent = C.etiqueta || ""; q(".mq-idea").innerHTML = md(C.idea || ""); q(".mq-pred").hidden = OPS.length < 2;

  function nota() {
    const n = C.notas || {}; if (k === 0) return n[0] || "Pulsa «Paso» y pasa la primera pieza."; if (k > N) return n.fin || "Y esto es todo junto.";
    const p = D.piezas[k - 1]; return n[k] || (p.error ? "Esta no compila." : p.sale === null ? "`" + p.entra + "`: no sale nada." : "`" + p.entra + "`: sale `" + p.sale + "`.");
  }
  function regla() {
    const p = k >= 1 && k <= N && !tapado ? D.piezas[k - 1] : null, r = p && D.ramas ? D.ramas[p.cabe ? "si" : "no"] : null;
    return '<div class="mq-caja"><div class="mq-barra"><span>La regla</span><span>' + esc(D.programa) + '</span></div><pre class="mq-cod" tabindex="0">' + (r ? esc(D.regla.slice(0, r[0])) + "<mark>" + esc(D.regla.slice(...r)) + "</mark>" + esc(D.regla.slice(r[1])) : esc(D.regla)) + "</pre></div>";
  }
  function medio(p) {
    if (D.modo === "union") return '<span class="' + (p.cabe ? "si" : "no") + '">' + (p.cabe ? "Sí" : "No") + "</span>" + (p.huecos || []).map(([h, v]) => '<div class="mq-t"><b>' + esc(h) + "</b> = " + esc(v) + "</div>").join("");
    if (D.modo === "llamadas") return p.error ? '<span class="si">TS' + p.error.codigo + "</span>" : p.huecos.map(([h, v]) => '<div class="mq-t"><b>' + esc(h) + "</b> = " + esc(v) + "</div>").join("");
    return '<span class="fl" aria-hidden="true">' + (D.modo === "pasos" ? "=" : "→") + "</span>";
  }
  function fila(p, i) {
    const va = i + 1 === k, luego = i + 1 > k, tapa = va && tapado, r = rotulo(p), cl = p.error ? " mal" : p.sale === null || p.sale === "never" ? " nada" : "";
    return '<div class="mq-r' + (D.modo === "objeto" || D.modo === "pasos" ? " tres" : "") + (va ? " va" : "") + (luego ? " luego" : "") + '"><div class="mq-t entra">' + esc(p.entra) + '</div><div class="mq-medio oculto">' + (tapa ? "" : medio(p)) + '</div><div class="oculto">' +
      (tapa ? '<div class="mq-ops">' + OPS.map(o => '<button type="button" class="mq-op" data-o="' + esc(o) + '">' + esc(o) + "</button>").join("") + "</div>" : '<span class="mq-sale' + cl + '">' + esc(r) + "</span>") + "</div>" + (p.error && !tapa ? '<div class="orig oculto" lang="en">' + p.error.mensaje.map(esc).join("<br>") + "</div>" : "") + "</div>";
  }
  function pinta() {
    let t = nota(); if (tapado) t = "**Dilo tú.** ¿Qué sale de aquí? Toca una respuesta."; else if (dicho !== null) t = (dicho === rotulo(D.piezas[k - 1]) ? "**Justo.** " : "**Casi.** Habías dicho `" + dicho + "`. ") + t;
    q(".mq-narr").innerHTML = md(t); const c = CABEZAS[D.modo];
    q(".mq-escena").innerHTML = regla() + '<div class="mq-caja"><div class="mq-barra vino"><span>Lo que contesta el compilador</span><span>antes de ejecutar</span></div><div class="mq-r cabeza' + (D.modo === "objeto" || D.modo === "pasos" ? " tres" : "") + '"><span>' + c[0] + "</span><span>" + (D.modo === "union" ? "¿Cabe en " + esc(D.piezas[0].pregunta) + "?" : c[1]) + "</span><span>" + c[2] + "</span></div>" + D.piezas.map(fila).join("") +
      (D.total ? '<div class="mq-total' + (k > N ? "" : " aun") + '"><h6>Todo junto</h6><div class="mq-t">' + esc(D.total) + "</div></div>" : "") + "</div>";
    q(".mq-cuenta").textContent = "Paso " + (k + 1) + " de " + (ULT + 1); q(".mq-atras").disabled = k === 0; q(".mq-sigue").disabled = !tapado && k === ULT; q(".mq-sigue").textContent = tapado ? "Verlo" : "Paso ▶"; q(".mq-pred").setAttribute("aria-pressed", String(pred));
    MEMO.set(C.archivo, { k, pred });
  }
  const tapa = () => { dicho = null; tapado = pred && k >= 1 && k <= N; };
  q(".mq-sigue").addEventListener("click", () => { if (tapado) tapado = false; else if (k < ULT) { k++; tapa(); } pinta(); });
  q(".mq-atras").addEventListener("click", () => { if (k) k--; tapado = false; dicho = null; pinta(); });
  q(".mq-pred").addEventListener("click", () => { pred = !pred; tapado = false; dicho = null; if (pred && k === ULT) k = 0; pinta(); });
  q(".mq-escena").addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b || !tapado) return; dicho = b.dataset.o; tapado = false; pinta(); q(".mq-sigue").disabled || q(".mq-sigue").focus(); });
  const proy = q(".mq-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".mq-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".mq-atras").click(); } });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "titulo", "etiqueta", "idea", "notas", "trampas"].map(n => [n, model.get(n)]));
  if (DATOS.has(C.archivo)) return monta(DATOS.get(C.archivo), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + C.archivo, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(C.archivo, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
