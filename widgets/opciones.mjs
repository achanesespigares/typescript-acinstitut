// opciones.mjs · Los interruptores del compilador (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// Todas las combinaciones están preguntadas al compilador (datos/opciones/*.json, los escribe herramientas/opciones.mjs).
// Directiva: {"archivo":"…","titulo":"…","etiqueta":"…","idea":"…","puestas":["strict"],"dice":{"strict":"para qué sirve"},"explica":{"7006":"lo que quiere decir",…}}
const ESTILOS = `
.op{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.op *{ box-sizing:border-box; } .op p{ margin:0; }
.op-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .op-tit{ font:700 18px/1.2 var(--titulo); } .op-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.op-idea{ color:var(--sub); max-width:72ch; } .op code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.op-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.op-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .op-b:hover{ background:var(--suave); } .op button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.op-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .op-b.prim:hover{ background:var(--oscuro); } .op-b:disabled{ opacity:.35; cursor:default; } .op-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .op-b[hidden]{ display:none; } .op-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.op-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .op-narr{ min-height:7.6em; } }
.op-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .op-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .op-barra.vino{ background:var(--acento); } .op-barra span:last-child{ font-weight:500; text-align:right; }
.op-cod{ margin:0; padding:9px 12px; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; white-space:pre; } .op-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:1px 2px; margin:0 -2px; }.op-escena{ display:grid; gap:12px; align-items:start; } .op-cod{ padding:6px 0; } .op-cod > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .op-cod i{ display:inline-block; width:2ch; margin-right:12px; text-align:right; color:var(--banda); font-style:normal; }
.op-sal{ border-top:2px solid var(--tinta); padding:8px 12px; font:500 13.5px/1.6 var(--mono); } .op-sal h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .op-sal p{ min-height:1.6em; overflow-wrap:anywhere; } .op-sal .aun{ visibility:hidden; } .op-sal small{ font:500 12.5px var(--mono); color:var(--banda); margin-right:8px; }
.op-cod mark{ background:none; color:inherit; text-decoration:underline wavy var(--acento) 2px; text-underline-offset:4px; } .op-cod .e{ background:color-mix(in srgb,var(--acento) 12%,#fff); }
.op-ops{ display:grid; } .op-o{ display:grid; grid-template-columns:44px minmax(0,1fr); gap:2px 12px; align-items:center; padding:10px 12px; border:0; border-top:1px solid var(--fila); background:#fff; font:inherit; color:inherit; text-align:left; cursor:pointer; } .op-o:first-child{ border-top:0; } .op-o:hover{ background:var(--suave); } .op-o code{ padding:0; background:none; font-weight:600; overflow-wrap:anywhere; } .op-o small{ grid-column:2; font:400 14px/1.45 var(--texto); color:var(--sub); } .op-o u{ width:44px; height:24px; border-radius:12px; border:2px solid var(--filete); position:relative; text-decoration:none; background:#fff; } .op-o u::after{ content:""; position:absolute; width:14px; height:14px; border-radius:50%; background:var(--filete); left:3px; top:3px; transition:left .15s; } .op-o[aria-checked=true] u{ background:var(--acento); border-color:var(--acento); } .op-o[aria-checked=true] u::after{ background:#fff; left:23px; }
.op-err{ border-top:2px solid var(--tinta); padding:9px 12px; } .op-err h6{ margin:0 0 6px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .op-err p + p{ margin-top:7px; } .op-err b{ color:var(--acento); font:600 13.5px var(--mono); } .op-escena{ grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); } @container (max-width:640px){ .op-escena{ grid-template-columns:minmax(0,1fr); } .op-escena > :last-child{ order:-1; } }
.op:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .op:fullscreen .op-tit{ font-size:26px; } .op:fullscreen .op-cod{ font-size:20px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();

function monta(D, C, el) {
  const ini = () => new Set(C.puestas || []); let on = MEMO.get(C.archivo) || ini();
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="op" tabindex="-1"><div class="op-cab"><span class="op-tit"></span><span class="op-etq"></span></div><p class="op-idea"></p><div class="op-fila"><button type="button" class="op-b op-todas">Todas</button><button type="button" class="op-b op-ninguna">Ninguna</button><button type="button" class="op-b op-ini">Como viene</button><button type="button" class="op-b op-proy" title="Pantalla completa, para clase">Proyectar</button></div><div class="op-escena"><div class="op-caja"><div class="op-barra"><span></span><span class="op-n" aria-live="polite"></span></div><pre class="op-cod" tabindex="0"></pre><div class="op-err"><h6>Lo que dice el compilador</h6><div class="op-lista"></div></div></div><div class="op-caja"><div class="op-barra vino"><span>Los interruptores</span><span>tsconfig.json</span></div><div class="op-ops"></div></div></div></div>';
  const q = s => el.querySelector(s), raiz = q(".op"); q(".op-tit").textContent = C.titulo || ""; q(".op-etq").textContent = C.etiqueta || ""; q(".op-idea").innerHTML = md(C.idea || ""); q(".op-barra span").textContent = D.programa;
  q(".op-ops").innerHTML = D.opciones.map(o => '<button type="button" role="switch" class="op-o" data-o="' + o + '"><u aria-hidden="true"></u><code>' + o + "</code><small>" + md((C.dice || {})[o] || "") + "</small></button>").join("");
  function pinta() {
    const m = D.opciones.reduce((s, o, i) => s + (on.has(o) ? 1 << i : 0), 0), es = D.casos[m].map(i => D.errores[i]).sort((a, b) => a.linea - b.linea);
    q(".op-cod").innerHTML = D.codigo.map((l, i) => { const e = es.find(x => x.linea === i + 1); return '<span class="' + (e ? "e" : "") + '"><i>' + (i + 1) + "</i>" + (e ? esc(l.slice(0, e.desde)) + "<mark>" + esc(l.slice(e.desde, e.desde + e.largo)) + "</mark>" + esc(l.slice(e.desde + e.largo)) : esc(l) || " ") + "</span>"; }).join("");
    q(".op-n").textContent = es.length ? es.length + (es.length === 1 ? " error" : " errores") : "ni una queja"; q(".op-lista").innerHTML = es.length ? es.map(e => "<p><b>Línea " + e.linea + "</b> · " + md((C.explica || {})[e.codigo + ":" + e.linea] || (C.explica || {})[e.codigo] || e.mensaje) + "</p>").join("") : "<p>Nada. Compila, y los fallos siguen ahí.</p>";
    el.querySelectorAll(".op-o").forEach(b => b.setAttribute("aria-checked", String(on.has(b.dataset.o)))); MEMO.set(C.archivo, on);
  }
  q(".op-ops").addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b) return; const o = b.dataset.o; if (on.has(o)) on.delete(o); else on.add(o); pinta(); });
  q(".op-todas").addEventListener("click", () => { on = new Set(D.opciones); pinta(); }); q(".op-ninguna").addEventListener("click", () => { on = new Set(); pinta(); }); q(".op-ini").addEventListener("click", () => { on = ini(); pinta(); });
  const proy = q(".op-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "titulo", "etiqueta", "idea", "puestas", "dice", "explica"].map(n => [n, model.get(n)]));
  if (DATOS.has(C.archivo)) return monta(DATOS.get(C.archivo), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + C.archivo, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(C.archivo, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
