// cuestionario.mjs · El cuestionario del capítulo 22, funcionando dentro del libro (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// Las preguntas, las reglas y lo que se ve son los del proyecto, compilados por tsc (datos/cuestionario, los lleva herramientas/proyectos.mjs). Aquí solo se guardan los estados y se dibuja el mapa.
// Directiva: {"modo":"mapa","titulo":…,"etiqueta":…,"idea":…,"notas":{"inicio":…,"bien":…,"mal":…,"sigue":…,"final":…,"otraVez":…,"atras":…}}
//       o:   {"modo":"frontera","titulo":…,"etiqueta":…,"idea":…,"notas":{"inicio":…,"bien":…},"roturas":[{"nombre":"Sin texto","de":"trozo del JSON","a":"otro","nota":…},…]}
const ESTILOS = `
.cu{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cu *{ box-sizing:border-box; } .cu p{ margin:0; }
.cu-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cu-tit{ font:700 18px/1.2 var(--titulo); } .cu-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cu-idea{ color:var(--sub); max-width:72ch; } .cu code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.cu-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cu-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .cu-b:hover{ background:var(--suave); } .cu button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cu-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cu-b.prim:hover{ background:var(--oscuro); } .cu-b:disabled{ opacity:.35; cursor:default; } .cu-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cu-b[hidden]{ display:none; } .cu-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cu-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cu-narr{ min-height:7.6em; } }
.cu-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .cu-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .cu-barra.vino{ background:var(--acento); } .cu-barra span:last-child{ font-weight:500; text-align:right; }
.cu-est{ border-top:2px solid var(--tinta); padding:8px 12px; min-height:74px; } .cu-est h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .cu-est p{ font:600 14px/1.5 var(--mono); overflow-wrap:anywhere; } .cu-est .cambia{ color:var(--acento); }
.cu-escena{ display:grid; gap:12px; align-items:start; grid-template-columns:minmax(0,1fr) minmax(0,1fr); } @container (max-width:600px){ .cu-escena{ grid-template-columns:minmax(0,1fr); } }
.cu-hoja{ padding:16px 14px; min-height:210px; font:400 16px/1.5 var(--texto); } .cu-hoja p{ margin:0 0 12px; } .cu-hoja p:first-child{ font-weight:600; } .cu-hoja button{ font:600 15px/1.2 var(--texto); padding:11px 16px; border:1px solid #666; border-radius:6px; background:#EDEDED; color:#111; cursor:pointer; display:block; margin:0 0 8px; text-align:left; } .cu-hoja button:hover{ background:#E0E0E0; } .cu-hoja input{ font:400 16px var(--texto); padding:9px 10px; border:1px solid #666; border-radius:6px; width:7em; margin:0 0 8px; background:#fff; color:#111; display:block; }
.cu-mapa{ padding:8px; } .cu-mapa svg{ display:block; width:100%; max-width:400px; height:auto; margin:auto; } .cu-mapa rect{ fill:#fff; stroke:var(--tinta); stroke-width:1.6; } .cu-mapa .aqui rect{ fill:var(--acento); stroke:var(--acento); } .cu-mapa .aqui text{ fill:#fff; } .cu-mapa text{ font:600 15.5px var(--mono); text-anchor:middle; fill:var(--tinta); } .cu-mapa .acc{ font:500 15.5px var(--mono); fill:#333; } .cu-mapa .cond{ font:400 14px var(--texto); fill:var(--banda); } .cu-mapa path{ fill:none; stroke:#777; stroke-width:1.6; } .cu-mapa path.va{ stroke:var(--acento); stroke-width:3.2; } .cu-mapa .acc.va{ fill:var(--acento); font-weight:700; }
.cu-est{ border-top:2px solid var(--tinta); padding:8px 12px; min-height:88px; } .cu-est p{ font:600 13.5px/1.5 var(--mono); overflow-wrap:anywhere; }
.cu h6{ margin:0 0 4px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .cu-cinta{ border:2px solid var(--tinta); padding:10px 12px; min-height:96px; } .cu-cinta ol{ list-style:none; display:flex; flex-wrap:wrap; gap:6px; margin:0; padding:0; } .cu-cinta li{ margin:0; } .cu-cinta button{ font:500 13px/1.2 var(--mono); padding:8px 10px; border:1px solid #888; border-radius:6px; background:#fff; color:var(--tinta); cursor:pointer; } .cu-cinta button:hover{ background:var(--suave); } .cu-cinta button[aria-current=step]{ background:var(--acento); border-color:var(--acento); color:#fff; }
.cu textarea{ display:block; width:100%; height:290px; border:0; margin:0; padding:10px 12px; font:400 13.5px/1.6 var(--mono); background:var(--fondo); color:var(--tinta); resize:vertical; } .cu textarea:focus-visible{ outline:3px solid var(--acento); outline-offset:-3px; }
.cu-dice{ padding:10px 12px; border-bottom:2px solid var(--tinta); min-height:74px; font:600 14px/1.5 var(--mono); overflow-wrap:anywhere; } .cu-dice.mal{ background:#F6E4E4; color:#8A1414; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const verlo = v => typeof v === "string" ? JSON.stringify(v) : v && typeof v === "object" ? "{ " + Object.entries(v).map(([k, x]) => k + ": " + verlo(x)).join(", ") + " }" : String(v);
const MEMO = new Map(); let DATOS;
const cab = (C, botones) => "<style>" + ESTILOS + '</style><div class="cu" tabindex="-1"><div class="cu-cab"><span class="cu-tit">' + esc(C.titulo || "") + '</span><span class="cu-etq">' + esc(C.etiqueta || "") + '</span></div><p class="cu-idea">' + md(C.idea || "") + '</p><div class="cu-fila">' + botones + '<button type="button" class="cu-b cu-proy" title="Pantalla completa, para clase">Proyectar</button></div><p class="cu-narr" aria-live="polite"></p>';
function proyectar(el) { const raiz = el.querySelector(".cu"), b = el.querySelector(".cu-proy"); if (!document.fullscreenEnabled || !raiz.requestFullscreen) b.remove(); else b.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); }); }
const MAPA = '<svg viewBox="0 0 400 214" role="img" aria-label="Los tres estados y las acciones que llevan de uno a otro"><defs><marker id="cu-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:#777;stroke:none"/></marker><marker id="cu-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:#7A1F36;stroke:none"/></marker></defs>' +
  '<path data-f="responde" d="M122 40H274"/><text class="acc" data-f="responde" x="198" y="33">responde</text><path data-f="sigue" d="M276 64H124"/><text class="acc" data-f="sigue" x="198" y="84">sigue</text><text class="cond" x="198" y="101">si quedan preguntas</text><path data-f="acaba" d="M334 76V158"/><text class="acc" data-f="acaba" style="text-anchor:end" x="325" y="126">sigue</text><text class="cond" style="text-anchor:end" x="325" y="143">si no quedan</text><path data-f="otraVez" d="M276 180H64V78"/><text class="acc" data-f="otraVez" x="150" y="172">otraVez</text>' +
  '<g data-n="preguntando"><rect x="6" y="28" width="116" height="48" rx="7"/><text x="64" y="58">preguntando</text></g><g data-n="corregida"><rect x="276" y="28" width="116" height="48" rx="7"/><text x="334" y="57">corregida</text></g><g data-n="final"><rect x="276" y="158" width="116" height="44" rx="7"/><text x="334" y="185">final</text></g></svg>';
function mapa(M, C, el) {
  const N = C.notas || {}, preguntas = M.leePreguntas(JSON.parse(M.texto)); let cinta = [{ estado: M.EMPIEZA, nota: "inicio" }], k = 0, vuelto = false;
  el.innerHTML = cab(C, "") + '<div class="cu-escena"><div class="cu-caja"><div class="cu-barra vino"><span>La página</span><span>tócala</span></div><div class="cu-hoja"></div></div><div class="cu-caja"><div class="cu-barra"><span>El mapa</span><span>estás en el de color</span></div><div class="cu-mapa">' + MAPA + '</div><div class="cu-est"><h6>El estado</h6><p></p></div></div></div><div class="cu-cinta"><h6>Las acciones. Pulsa una para volver a ese momento</h6><ol></ol></div></div>';
  const q = s => el.querySelector(s), hoja = q(".cu-hoja"); proyectar(el);
  function haz(accion) {
    const antes = cinta[k].estado, estado = M.siguiente(preguntas, antes, accion);
    cinta = cinta.slice(0, k + 1); cinta.push({ accion, estado, nota: accion.tipo === "responde" ? estado.acierto ? "bien" : "mal" : accion.tipo === "sigue" && estado.fase === "final" ? "final" : accion.tipo, flecha: accion.tipo === "sigue" && estado.fase === "final" ? "acaba" : accion.tipo }); k++; vuelto = false;
    pinta(); hoja.querySelector("input, button")?.focus();
  }
  function pinta() {
    const p = cinta[k]; M.pinta(hoja, preguntas, p.estado, haz); q(".cu-est p").textContent = verlo(p.estado); q(".cu-narr").innerHTML = md((vuelto ? N.atras : N[p.nota]) || "");
    el.querySelectorAll("[data-n]").forEach(g => g.setAttribute("class", g.dataset.n === p.estado.fase ? "aqui" : "")); el.querySelectorAll("[data-f]").forEach(g => { const va = !vuelto && g.dataset.f === p.flecha; g.classList.toggle("va", va); if (g.tagName === "path") g.setAttribute("marker-end", va ? "url(#cu-v)" : "url(#cu-p)"); });
    const ol = q(".cu-cinta ol"); ol.replaceChildren(...cinta.map((c, i) => { const li = document.createElement("li"), b = document.createElement("button"); b.type = "button"; b.textContent = !c.accion ? "empieza" : c.accion.tipo === "responde" ? "responde " + JSON.stringify(c.accion.respuesta) : c.accion.tipo; if (i === k) b.setAttribute("aria-current", "step"); b.addEventListener("click", () => { vuelto = i !== cinta.length - 1; k = i; pinta(); ol.children[i].firstChild.focus(); }); li.append(b); return li; }));
  }
  pinta();
}
function frontera(M, C, el) {
  const N = C.notas || {}, R = C.roturas || [];
  el.innerHTML = cab(C, '<button type="button" class="cu-b prim" data-r="-1">Como estaba</button>' + R.map((r, i) => '<button type="button" class="cu-b" data-r="' + i + '">' + esc(r.nombre) + "</button>").join("")) + '<div class="cu-escena"><div class="cu-caja"><div class="cu-barra"><span>preguntas.json</span><span>escribe aquí</span></div><textarea spellcheck="false" aria-label="preguntas.json"></textarea></div><div class="cu-caja"><div class="cu-barra vino"><span>leePreguntas</span><span class="cu-cuantas"></span></div><p class="cu-dice" aria-live="polite"></p><div class="cu-hoja"></div></div></div></div>';
  const q = s => el.querySelector(s), t = q("textarea"), hoja = q(".cu-hoja"); proyectar(el);
  function mira(nota) {
    const d = q(".cu-dice"); let preguntas, json = false;
    try { const dato = JSON.parse(t.value); json = true; preguntas = M.leePreguntas(dato); }
    catch (e) { d.className = "cu-dice mal"; d.textContent = (json ? "Error: " : "JSON.parse: ") + e.message; hoja.replaceChildren(); q(".cu-cuantas").textContent = "no pasa"; q(".cu-narr").innerHTML = md(nota || N.mal || ""); return; }
    d.className = "cu-dice"; d.textContent = preguntas.map(p => p.tipo).join(", "); q(".cu-cuantas").textContent = preguntas.length + (preguntas.length === 1 ? " pregunta" : " preguntas"); q(".cu-narr").innerHTML = md(nota || N.bien || "");
    let estado = M.EMPIEZA; const haz = a => { estado = M.siguiente(preguntas, estado, a); M.pinta(hoja, preguntas, estado, haz); hoja.querySelector("input, button")?.focus(); }; M.pinta(hoja, preguntas, estado, haz);
  }
  const lindo = M.texto.trimEnd().replace(/, "(opciones|buena)"/g, ',\n    "$1"');
  el.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => { const r = R[Number(b.dataset.r)]; t.value = r ? lindo.replace(r.de, r.a) : lindo; if (r && !lindo.includes(r.de)) throw new Error("La rotura «" + r.nombre + "» no encuentra su trozo"); mira(r ? r.nota : N.inicio); }));
  t.addEventListener("input", () => mira()); t.value = lindo; mira(N.inicio);
}
function render({ model, el }) {
  const C = Object.fromEntries(["modo", "titulo", "etiqueta", "idea", "notas", "roturas"].map(n => [n, model.get(n)]));
  // Si el libro vuelve a pintar el visualizador, se sigue con el mismo: lo que se ha hecho no se pierde
  const clave = C.modo + "|" + C.titulo, pon = M => { let caja = MEMO.get(clave); if (!caja) { caja = document.createElement("div"); MEMO.set(clave, caja); (C.modo === "frontera" ? frontera : mapa)(M, C, caja); } if (caja.parentNode !== el) el.replaceChildren(caja); };
  el.textContent = "Cargando el cuestionario…"; const u = f => new URL("../datos/cuestionario/" + f, import.meta.url).href;
  DATOS ??= Promise.all([import(u("juego.js")), import(u("pinta.js")), import(u("preguntas.js")), fetch(u("preguntas.json")).then(r => { if (!r.ok) throw new Error("preguntas.json: " + r.status); return r.text(); })]).then(([a, b, c, texto]) => ({ ...a, ...b, ...c, texto }));
  DATOS.then(pon).catch(e => { el.textContent = "No se ha podido cargar el cuestionario: " + e.message; });
}
export default { render };
