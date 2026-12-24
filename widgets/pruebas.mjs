// pruebas.mjs · ¿Se enteran las pruebas cuando algo se rompe? (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// Los resultados son los de node --test (datos/pruebas/*.json, los escribe herramientas/pruebas.mjs).
// Directiva: {"archivo":"…","titulo":"…","etiqueta":"…","idea":"…","notas":["una por versión",…],"solo":["notas cuando solo hay una prueba",…]}
const ESTILOS = `
.pr{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pr *{ box-sizing:border-box; } .pr p{ margin:0; }
.pr-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pr-tit{ font:700 18px/1.2 var(--titulo); } .pr-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pr-idea{ color:var(--sub); max-width:72ch; } .pr code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.pr-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pr-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .pr-b:hover{ background:var(--suave); } .pr button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pr-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pr-b.prim:hover{ background:var(--oscuro); } .pr-b:disabled{ opacity:.35; cursor:default; } .pr-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pr-b[hidden]{ display:none; } .pr-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.pr-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pr-narr{ min-height:7.6em; } }
.pr-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .pr-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .pr-barra.vino{ background:var(--acento); } .pr-barra span:last-child{ font-weight:500; text-align:right; }
.pr-cod{ margin:0; padding:9px 12px; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; white-space:pre; } .pr-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:1px 2px; margin:0 -2px; }.pr-escena{ display:grid; gap:12px; align-items:start; } .pr-cod{ padding:6px 0; } .pr-cod > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .pr-cod i{ display:inline-block; width:2ch; margin-right:12px; text-align:right; color:var(--banda); font-style:normal; }
.pr-sal{ border-top:2px solid var(--tinta); padding:8px 12px; font:500 13.5px/1.6 var(--mono); } .pr-sal h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .pr-sal p{ min-height:1.6em; overflow-wrap:anywhere; } .pr-sal .aun{ visibility:hidden; } .pr-sal small{ font:500 12.5px var(--mono); color:var(--banda); margin-right:8px; }
.pr-cod .q{ background:color-mix(in srgb,var(--filete) 26%,#fff); text-decoration:line-through; color:var(--banda); } .pr-cod .n{ background:color-mix(in srgb,var(--acento) 18%,#fff); box-shadow:inset 4px 0 0 var(--acento); }
.pr-r{ display:grid; grid-template-columns:26px minmax(0,1fr); gap:2px 10px; padding:9px 12px; border-top:1px solid var(--fila); align-items:start; width:100%; text-align:left; background:#fff; border-left:0; border-right:0; border-bottom:0; font:inherit; color:inherit; } button.pr-r{ cursor:pointer; } button.pr-r:hover{ background:var(--suave); } .pr-r:first-of-type{ border-top:0; } .pr-r b{ width:24px; height:24px; border-radius:50%; display:grid; place-items:center; font:700 14px/1 var(--titulo); background:var(--tinta); color:#fff; } .pr-r.mal b{ background:var(--acento); border-radius:4px; } .pr-r.duda b{ background:#fff; color:var(--tinta); border:1.5px solid var(--filete); } .pr-r.duda.mal b{ color:var(--acento); border-color:var(--acento); background:#fff; } .pr-r small{ grid-column:2; font:500 13px/1.5 var(--mono); color:var(--acento); min-height:1.5em; } .pr-r.fuera{ opacity:.35; }
.pr-res{ border-top:2px solid var(--tinta); padding:10px 12px; font:600 15px/1.4 var(--titulo); min-height:44px; } .pr-escena{ grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); } @container (max-width:640px){ .pr-escena{ grid-template-columns:minmax(0,1fr); } }
.pr:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .pr:fullscreen .pr-tit{ font-size:26px; } .pr:fullscreen .pr-cod{ font-size:20px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();

function monta(D, C, el) {
  const V = D.versiones, ULT = V.length - 1, max = Math.max(...V.map(v => v.codigo.length)); let { k, una, pred } = MEMO.get(C.archivo) || { k: 0, una: false, pred: false }, tapado = false, dicho = null;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pr" tabindex="-1"><div class="pr-cab"><span class="pr-tit"></span><span class="pr-etq"></span></div><p class="pr-idea"></p>' +
    '<div class="pr-fila"><button type="button" class="pr-b pr-atras" aria-label="Paso anterior">◀</button><button type="button" class="pr-b prim pr-sigue">Paso ▶</button><button type="button" class="pr-b pr-una" aria-pressed="false">Con una sola prueba</button><button type="button" class="pr-b pr-pred" aria-pressed="false" title="Di tú qué pruebas fallarán">Predicción</button><button type="button" class="pr-b pr-proy" title="Pantalla completa, para clase">Proyectar</button><span class="pr-cuenta"></span></div><p class="pr-narr" aria-live="polite"></p><div class="pr-escena"></div></div>';
  const q = s => el.querySelector(s), raiz = q(".pr");
  q(".pr-tit").textContent = C.titulo || ""; q(".pr-etq").textContent = C.etiqueta || ""; q(".pr-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const v = V[k], ps = una ? v.pruebas.slice(0, 1) : v.pruebas, malas = ps.filter(p => !p.bien).length, nota = (una ? C.solo : C.notas) || [];
    let t = nota[k] || ""; if (tapado) t = "**Dilo tú.** Toca las pruebas que van a fallar con este cambio. Después, «Comprobar»."; else if (dicho) t = (v.pruebas.every((p, i) => dicho.has(i) === !p.bien) ? "**Justo.** " : "**Casi.** Mira cuáles han fallado. ") + t;
    q(".pr-narr").innerHTML = md(t);
    q(".pr-escena").innerHTML = '<div class="pr-caja"><div class="pr-barra"><span>' + esc(D.programa) + "</span><span>" + esc(v.nombre) + '</span></div><pre class="pr-cod" tabindex="0" style="min-height:' + (max * 1.75 * 13.5 + 14) + 'px">' + v.codigo.map(([s, l]) => '<span class="' + ({ "-": "q", "+": "n", " ": "" })[s] + '"><i>' + (s === " " ? " " : s === "-" ? "−" : "+") + "</i>" + (esc(l) || " ") + "</span>").join("") + '</pre></div><div class="pr-caja"><div class="pr-barra vino"><span>node --test</span><span>' + (tapado ? "" : ps.length - malas + " de " + ps.length) + "</span></div>" +
      v.pruebas.map((p, i) => { const fuera = una && i > 0; if (tapado) { const m = dicho.has(i); return '<button type="button" class="pr-r duda' + (m ? " mal" : "") + '" aria-pressed="' + m + '" data-i="' + i + '"><b>' + (m ? "✗" : "?") + "</b><span>" + esc(p.prueba) + "</span><small></small></button>"; }
        return '<div class="pr-r' + (fuera ? " fuera duda" : p.bien ? "" : " mal") + '"><b aria-label="' + (fuera ? "no está" : p.bien ? "bien" : "falla") + '">' + (fuera ? "–" : p.bien ? "✓" : "✗") + "</b><span>" + esc(p.prueba) + "</span><small>" + (fuera || p.bien ? "" : "esperaba " + esc(p.espera) + ", sale " + esc(p.sale)) + "</small></div>"; }).join("") +
      '<div class="pr-res">' + (tapado ? "" : k === 0 ? "Todo en verde, y está bien." : malas ? "Cazado." : "Todo en verde, y **está roto**.".replace(/\*\*(.+)\*\*/, "<b>$1</b>")) + "</div></div>";
    q(".pr-cuenta").textContent = "Versión " + (k + 1) + " de " + (ULT + 1); q(".pr-atras").disabled = k === 0; q(".pr-sigue").disabled = !tapado && k === ULT; q(".pr-sigue").textContent = tapado ? "Comprobar" : "Paso ▶"; q(".pr-una").setAttribute("aria-pressed", String(una)); q(".pr-pred").setAttribute("aria-pressed", String(pred)); q(".pr-pred").disabled = una; MEMO.set(C.archivo, { k, una, pred });
  }
  q(".pr-sigue").addEventListener("click", () => { if (tapado) tapado = false; else if (k < ULT) { k++; dicho = null; tapado = pred && !una; if (tapado) dicho = new Set(); } pinta(); }); q(".pr-atras").addEventListener("click", () => { if (k) k--; tapado = false; dicho = null; pinta(); });
  q(".pr-una").addEventListener("click", () => { una = !una; pred = false; tapado = false; dicho = null; pinta(); }); q(".pr-pred").addEventListener("click", () => { pred = !pred; tapado = false; dicho = null; if (pred && k === ULT) k = 0; pinta(); });
  q(".pr-escena").addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (!b || !tapado) return; const i = Number(b.dataset.i); if (dicho.has(i)) dicho.delete(i); else dicho.add(i); pinta(); q('[data-i="' + i + '"]').focus(); });
  const proy = q(".pr-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input")) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".pr-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".pr-atras").click(); } });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "titulo", "etiqueta", "idea", "notas", "solo"].map(n => [n, model.get(n)]));
  if (DATOS.has(C.archivo)) return monta(DATOS.get(C.archivo), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + C.archivo, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(C.archivo, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
