// pagina.mjs · Una página que se puede tocar, y su programa a cámara lenta (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// La página es de verdad: funciona con el programa del libro (datos/paginas/*.mjs, los escribe herramientas/pagina.mjs). El visualizador solo guarda una foto en cada línea y luego las pasa.
// Directiva: {"archivo":"datos/paginas/19-pagina-votos.mjs","titulo":"…","etiqueta":"…","idea":"…","toca":"qué hacer con la página","notas":{"13":"al pasar por la línea 13",…},"fin":"al acabar"}
const ESTILOS = `
.pa{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pa *{ box-sizing:border-box; } .pa p{ margin:0; }
.pa-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pa-tit{ font:700 18px/1.2 var(--titulo); } .pa-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pa-idea{ color:var(--sub); max-width:72ch; } .pa code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.pa-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pa-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .pa-b:hover{ background:var(--suave); } .pa button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pa-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pa-b.prim:hover{ background:var(--oscuro); } .pa-b:disabled{ opacity:.35; cursor:default; } .pa-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pa-b[hidden]{ display:none; } .pa-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.pa-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pa-narr{ min-height:7.6em; } }
.pa-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .pa-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .pa-barra.vino{ background:var(--acento); } .pa-barra span:last-child{ font-weight:500; text-align:right; }
.pa-cod{ margin:0; padding:9px 12px; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; white-space:pre; } .pa-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:1px 2px; margin:0 -2px; }.pa-escena{ display:grid; gap:12px; align-items:start; } .pa-cod{ padding:6px 0; } .pa-cod > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .pa-cod i{ display:inline-block; width:2ch; margin-right:12px; text-align:right; color:var(--banda); font-style:normal; }
.pa-sal{ border-top:2px solid var(--tinta); padding:8px 12px; font:500 13.5px/1.6 var(--mono); } .pa-sal h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .pa-sal p{ min-height:1.6em; overflow-wrap:anywhere; } .pa-sal .aun{ visibility:hidden; } .pa-sal small{ font:500 12.5px var(--mono); color:var(--banda); margin-right:8px; }
.pa-cod .va{ background:color-mix(in srgb,var(--acento) 20%,#fff); box-shadow:inset 4px 0 0 var(--acento); }
.pa-escena{ grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); } @container (max-width:640px){ .pa-escena{ grid-template-columns:minmax(0,1fr); } .pa-escena > :last-child{ order:-1; } }
.pa-hoja{ padding:16px 14px; min-height:var(--hoja,110px); font:400 16px/1.5 var(--texto); } .pa-hoja p{ margin:8px 0 0; min-height:1.5em; } .pa-hoja p:first-child{ margin-top:0; } .pa-hoja button{ font:600 15px/1 var(--texto); padding:11px 16px; border:1px solid #666; border-radius:6px; background:#EDEDED; color:#111; cursor:pointer; } .pa-hoja button:hover{ background:#E0E0E0; } .pa-hoja label{ display:block; margin-bottom:4px; } .pa-hoja input{ font:400 16px var(--texto); padding:9px 10px; border:1px solid #666; border-radius:6px; width:6.5em; margin-right:6px; background:#fff; color:#111; } .pa-hoja #cuenta, .pa-hoja #media{ font-size:20px; font-weight:700; } .pa-hoja #aviso{ color:#9A1B1B; font-weight:600; } .pa-hoja #boton{ margin-top:10px; } .pa-hoja pre{ font:400 13px/1.6 var(--mono); margin:10px 0 0; padding:8px 10px; background:var(--fondo); border:0; border-radius:0; overflow:auto; } .pa-hoja button:disabled{ opacity:.4; cursor:default; } .pa-hoja pre + p{ font:600 14px/1.5 var(--mono); } .pa-hoja.foto{ background:repeating-linear-gradient(135deg,#fff 0 9px,#FAF6F5 9px 18px); pointer-events:none; }
.pa-est{ border-top:2px solid var(--tinta); padding:8px 12px; min-height:74px; } .pa-est h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .pa-est p{ font:600 14px/1.5 var(--mono); overflow-wrap:anywhere; } .pa-est .cambia{ color:var(--acento); }
.pa:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .pa:fullscreen .pa-tit{ font-size:26px; } .pa:fullscreen .pa-cod{ font-size:20px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();

const verlo = v => typeof v === "string" ? '"' + v + '"' : Array.isArray(v) ? "[" + v.map(verlo).join(", ") + "]" : v && typeof v === "object" ? "{ " + Object.entries(v).map(([k, x]) => k + ": " + verlo(x)).join(", ") + " }" : String(v);
function monta(M, C, el) {
  const D = M.D; let cinta = [], graba = false, k = -1, lento = true;                 // k = -1: la página está viva
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pa" tabindex="-1"><div class="pa-cab"><span class="pa-tit"></span><span class="pa-etq"></span></div><p class="pa-idea"></p>' +
    '<div class="pa-fila"><button type="button" class="pa-b pa-atras" aria-label="Paso anterior">◀</button><button type="button" class="pa-b prim pa-sigue">Paso ▶</button><button type="button" class="pa-b pa-vivo">Volver a la página</button><button type="button" class="pa-b pa-lento" aria-pressed="true" title="Si lo quitas, la página funciona sin pararse">Cámara lenta</button><button type="button" class="pa-b pa-proy" title="Pantalla completa, para clase">Proyectar</button><span class="pa-cuenta"></span></div><p class="pa-narr" aria-live="polite"></p><div class="pa-escena"></div></div>';
  const q = s => el.querySelector(s), raiz = q(".pa");
  q(".pa-tit").textContent = C.titulo || ""; q(".pa-etq").textContent = C.etiqueta || ""; q(".pa-idea").innerHTML = md(C.idea || "");
  q(".pa-escena").innerHTML = '<div class="pa-caja"><div class="pa-barra"><span>' + esc(D.programa) + '</span><span class="pa-l"></span></div><pre class="pa-cod" tabindex="0">' + D.codigo.map((l, i) => "<span data-l='" + (i + 1) + "'><i>" + (i + 1) + "</i>" + (esc(l) || " ") + "</span>").join("") + '</pre></div><div class="pa-caja"><div class="pa-barra vino"><span>La página</span><span class="pa-q"></span></div><div class="pa-hoja pa-viva"></div><div class="pa-hoja foto" inert hidden></div><div class="pa-est"><h6>El estado</h6><p></p></div></div>';
  if (D.codigo.length > 34) q(".pa-cod").style.maxHeight = "35em"; const viva = q(".pa-viva"), foto = q(".pa-hoja.foto"); viva.innerHTML = D.html;
  const copia = () => { const c = viva.cloneNode(true), a = viva.querySelectorAll("input"); c.querySelectorAll("input").forEach((x, i) => x.setAttribute("value", a[i].value)); return c.innerHTML; };
  let ultimo = ""; const doc = { querySelector: s => viva.querySelector(s), createElement: t => document.createElement(t) };
  M.arranca(doc, (l, f) => { let v = "todavía no existe"; try { v = D.estado + " = " + verlo(f()); } catch { /* aún no se ha declarado */ } ultimo = f; if (graba) cinta.push({ l, v, foto: copia() }); });
  const ahora = () => D.estado + " = " + verlo(ultimo());
  // Se graba lo que haga el programa al tocar la página, y después se pasa despacio
  for (const e of ["click", "submit"]) { viva.addEventListener(e, () => { graba = true; cinta = []; }, true); viva.addEventListener(e, () => { graba = false; if (cinta.length) { cinta.push({ l: 0, v: ahora(), foto: copia() }); k = lento ? 0 : -1; pinta(); if (lento) q(".pa-sigue").focus(); } }); }
  const coloca = el.coloca = () => { const pre = q(".pa-cod"), va = q(".va"); if (va && pre.scrollHeight > pre.clientHeight) pre.scrollTop += va.getBoundingClientRect().top - pre.getBoundingClientRect().top - pre.clientHeight / 2; };
  function pinta() {
    const p = k >= 0 ? cinta[k] : null; viva.hidden = !!p; foto.hidden = !p; if (p) { foto.innerHTML = p.foto; }
    q(".pa-narr").innerHTML = md(!p ? C.toca || "Toca la página." : !p.l ? C.fin || "Ha acabado. Vuelve a la página y prueba otra cosa." : (C.notas || {})[p.l] || "Línea " + p.l + ".");
    q(".pa-l").textContent = p ? p.l ? "línea " + p.l : "ha acabado" : "esperando"; q(".pa-q").textContent = p ? "una foto de ese momento" : "tócala"; const e = q(".pa-est p"), v = p ? p.v : ahora(); e.textContent = v; e.className = p && k > 0 && cinta[k - 1].v !== p.v ? "cambia" : "";
    el.querySelectorAll(".pa-cod > span").forEach(s => s.className = p && Number(s.dataset.l) === p.l ? "va" : "");
    coloca();
    q(".pa-cuenta").textContent = p ? "Paso " + (k + 1) + " de " + cinta.length : ""; q(".pa-atras").disabled = !(k > 0); q(".pa-sigue").disabled = !p || k === cinta.length - 1; q(".pa-vivo").disabled = !p; q(".pa-lento").setAttribute("aria-pressed", String(lento));
  }
  q(".pa-sigue").addEventListener("click", () => { if (k < cinta.length - 1) k++; pinta(); }); q(".pa-atras").addEventListener("click", () => { if (k > 0) k--; pinta(); });
  q(".pa-vivo").addEventListener("click", () => { k = -1; pinta(); const f = viva.querySelector("input, button"); if (f) f.focus(); }); q(".pa-lento").addEventListener("click", () => { lento = !lento; k = -1; pinta(); });
  const proy = q(".pa-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input")) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".pa-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".pa-atras").click(); } });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "titulo", "etiqueta", "idea", "toca", "notas", "fin"].map(n => [n, model.get(n)]));
  // Si el libro vuelve a pintar el visualizador, se sigue con la misma página: lo que se ha tocado no se pierde
  const clave = C.archivo + "|" + C.titulo, pon = D => { let caja = MEMO.get(clave); if (!caja) { caja = document.createElement("div"); MEMO.set(clave, caja); monta(D, C, caja); } if (caja.parentNode !== el) el.replaceChildren(caja); caja.coloca(); };
  if (DATOS.has(C.archivo)) return pon(DATOS.get(C.archivo));
  el.textContent = "Cargando el visualizador…";
  import(new URL("../" + C.archivo, import.meta.url).href)
    .then(D => { DATOS.set(C.archivo, D); pon(D); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
