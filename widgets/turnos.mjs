// turnos.mjs · Quién va ahora, quién espera y hasta cuándo (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// No decide ningún orden: enseña el que siguió Node (datos/turnos/*.json, los escribe herramientas/turnos.mjs).
// Directiva: {"archivo":"datos/turnos/16-esperar-2.json","vista":"reloj" o "colas","titulo":"…","etiqueta":"…","idea":"…",
//             "rotulos":["Ana","Leo","Eva"],      cómo se llama cada cosa que espera, por orden de llegada
//             "salta":[1,4,5],                    líneas que no hace falta parar a ver
//             "programa":true,                    en el reloj, enseñar también cuándo está ocupado el programa
//             "notas":["al primer paso",…]}       una por paso
const ESTILOS = `
.tu{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.tu *{ box-sizing:border-box; } .tu p{ margin:0; }
.tu-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .tu-tit{ font:700 18px/1.2 var(--titulo); } .tu-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.tu-idea{ color:var(--sub); max-width:72ch; } .tu code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.tu-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.tu-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .tu-b:hover{ background:var(--suave); } .tu button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.tu-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .tu-b.prim:hover{ background:var(--oscuro); } .tu-b:disabled{ opacity:.35; cursor:default; } .tu-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .tu-b[hidden]{ display:none; } .tu-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.tu-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .tu-narr{ min-height:7.6em; } }
.tu-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .tu-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .tu-barra.vino{ background:var(--acento); } .tu-barra span:last-child{ font-weight:500; text-align:right; }
.tu-cod{ margin:0; padding:9px 12px; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; white-space:pre; } .tu-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:1px 2px; margin:0 -2px; }.tu-escena{ display:grid; gap:12px; align-items:start; } .tu-cod{ padding:6px 0; } .tu-cod > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .tu-cod i{ display:inline-block; width:2ch; margin-right:12px; text-align:right; color:var(--banda); font-style:normal; }
.tu-sal{ border-top:2px solid var(--tinta); padding:8px 12px; font:500 13.5px/1.6 var(--mono); } .tu-sal h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .tu-sal p{ min-height:1.6em; overflow-wrap:anywhere; } .tu-sal .aun{ visibility:hidden; } .tu-sal small{ font:500 12.5px var(--mono); color:var(--banda); margin-right:8px; }
.tu-escena{ grid-template-columns:minmax(0,1.2fr) minmax(0,1fr); } @container (max-width:640px){ .tu-escena{ grid-template-columns:minmax(0,1fr); } }
.tu-cod .va{ background:color-mix(in srgb,var(--acento) 20%,#fff); box-shadow:inset 4px 0 0 var(--acento); } .tu-cod .deja{ box-shadow:inset 4px 0 0 var(--filete); background:color-mix(in srgb,var(--filete) 22%,#fff); }
.tu-carril{ padding:8px 12px 0; } .tu-carril:last-of-type{ padding-bottom:4px; } .tu-carril h6{ margin:0 0 4px; font:600 13px/1.3 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .tu-carril h6 span{ font-weight:500; color:var(--banda); }
.tu-via{ position:relative; height:22px; background:var(--fondo); border:1px solid var(--fila); overflow:hidden; } .tu-via b{ position:absolute; top:0; bottom:0; } .tu-via .plan{ border:1.5px dashed var(--filete); } .tu-via .hecho{ background:var(--acento); transition:width .45s; } .tu-via .tarde{ background:repeating-linear-gradient(135deg,var(--acento) 0 4px,#fff 4px 8px); transition:width .45s; } .tu-via .ocupa{ background:var(--tinta); transition:width .45s; } .tu-via .ya{ width:2px; background:var(--tinta); transition:left .45s; }
.tu-eje{ display:flex; justify-content:space-between; padding:4px 12px 8px; font:500 12px var(--mono); color:var(--banda); }
.tu-ahora{ padding:10px 12px; min-height:62px; } .tu-ahora h6, .tu-cola h6{ margin:0 0 6px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .tu-ahora p{ font:600 15px/1.35 var(--titulo); } .tu-cola{ border-top:1px solid var(--fila); padding:9px 12px; min-height:76px; } .tu-chips{ display:flex; flex-wrap:wrap; gap:7px; } .tu-chip{ font:600 13.5px/1.35 var(--titulo); border:2px solid var(--acento); background:var(--acento); color:#fff; border-radius:5px; padding:5px 10px; } .tu-chip.t{ background:#fff; color:var(--acento); }
.tu-ops{ display:flex; flex-wrap:wrap; gap:7px; } .tu-op{ font:600 13.5px/1.4 var(--mono); background:#fff; color:var(--acento); border:2px solid var(--acento); border-radius:5px; padding:7px 10px; cursor:pointer; } .tu-op:hover{ background:var(--suave); }
.tu:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .tu:fullscreen .tu-tit{ font-size:26px; } .tu:fullscreen :is(.tu-cod,.tu-sal,.tu-chip,.tu-op,.tu-ahora p,.tu-carril h6){ font-size:20px; } .tu:fullscreen .tu-via{ height:34px; } @media (prefers-reduced-motion:reduce){ .tu-via b{ transition:none; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();

function monta(D, C, el) {
  // Los pasos que se saltan dejan lo que han hecho en el anterior
  const P = [], salta = new Set(C.salta || []); for (const p of D.pasos) { const u = P.at(-1); if (!p.fin && salta.has(p.l)) { if (u) Object.assign(u, { micro: p.micro, tareas: p.tareas, sal: p.sal, suelta: p.suelta || u.suelta }); } else P.push({ ...p }); }
  const vistas = []; { const v = new Set(); for (const p of P) { for (const id of [...p.tareas, ...p.micro]) v.add(id); vistas.push(new Set(v)); } }
  const nombre = id => (C.rotulos || [])[D.cosas.findIndex(c => c.id === id)] || "línea " + (D.cosas.find(c => c.id === id) || {}).l, colas = C.vista === "colas", ULT = P.length - 1;
  let { k, pred } = MEMO.get(C.archivo) || { k: 0, pred: false }, tapado = false, dicho = null;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="tu" tabindex="-1"><div class="tu-cab"><span class="tu-tit"></span><span class="tu-etq"></span></div><p class="tu-idea"></p>' +
    '<div class="tu-fila"><button type="button" class="tu-b tu-atras" aria-label="Paso anterior">◀</button><button type="button" class="tu-b prim tu-sigue">Paso ▶</button><button type="button" class="tu-b tu-pred" aria-pressed="false" title="Di tú qué se escribe antes de verlo">Predicción</button><button type="button" class="tu-b tu-proy" title="Pantalla completa, para clase">Proyectar</button><span class="tu-cuenta"></span></div><p class="tu-narr" aria-live="polite"></p><div class="tu-escena"></div></div>';
  const q = s => el.querySelector(s), raiz = q(".tu");
  q(".tu-tit").textContent = C.titulo || ""; q(".tu-etq").textContent = C.etiqueta || ""; q(".tu-idea").innerHTML = md(C.idea || "");
  q(".tu-pred").hidden = !colas; const escribe = i => i > 0 && P[i].sal > P[i - 1].sal;
  function codigo(p) {
    return '<div class="tu-caja"><div class="tu-barra"><span>' + esc(D.programa) + "</span><span>" + (p.fin ? "final" : p.l ? "línea " + p.l : "esperando") + '</span></div><pre class="tu-cod" tabindex="0">' + D.codigo.map((l, i) => '<span class="' + (i + 1 === p.l ? "va" : "") + '"><i>' + (i + 1) + "</i>" + (esc(l) || " ") + "</span>").join("") + "</pre></div>";
  }
  const salida = n => '<div class="tu-sal"><h6>Lo que escribe</h6>' + D.salida.map((s, i) => '<p class="' + (i < n ? "" : "aun") + '">' + (colas ? "" : "<small>" + s.t + " ms</small>") + esc(s.x) + "</p>").join("") + "</div>";
  function reloj(p, i) {
    const pc = x => (100 * x / D.fin).toFixed(2) + "%", b = (c, a, z) => '<b class="' + c + '" style="left:' + pc(a) + ";width:" + pc(Math.max(z - a, 0)) + '"></b>', ya = '<b class="ya" style="left:min(' + pc(p.t) + ', calc(100% - 2px))"></b>';
    const ocupado = []; for (let j = 0; j < i; j++) if (P[j + 1].t > P[j].t && !P[j].fin && !P[j + 1].llega && !(P[j + 1].turno && !P[j].turno) && !P[j].suelta) ocupado.push([P[j].t, P[j + 1].t]);
    return '<div class="tu-caja"><div class="tu-barra vino"><span>El reloj</span><span>' + p.t + " ms</span></div>" + (C.programa ? '<div class="tu-carril"><h6>El programa<span>' + (ocupado.length ? "ha estado ocupado" : "") + '</span></h6><div class="tu-via">' + ocupado.map(([a, z]) => b("ocupa", a, z)).join("") + ya + "</div></div>" : "") +
      D.barras.map(x => { const v = vistas[i].has(x.id) || x.hasta <= p.t && x.desde < p.t, llego = v && x.hasta <= p.t && !p.tareas.includes(x.id), e = !v ? "aún no se ha pedido" : llego ? (x.hasta > x.vence ? "le tocaba a los " + x.vence + " ms" : "acabó a los " + x.hasta + " ms") : p.t >= x.vence ? "lista, y nadie la atiende" : "esperando";
        return '<div class="tu-carril"><h6>' + esc(nombre(x.id)) + "<span>" + e + '</span></h6><div class="tu-via">' + (v ? b("plan", x.desde, x.vence) + b("hecho", x.desde, Math.min(p.t, x.vence)) + (p.t > x.vence && x.hasta > x.vence ? b("tarde", x.vence, Math.min(p.t, x.hasta)) : "") : "") + ya + "</div></div>"; }).join("") +
      '<div class="tu-eje"><span>0</span><span>' + D.fin + " ms</span></div>" + salida(p.sal) + "</div>";
  }
  function pilas(p, tapa) {
    const chips = (xs, c) => '<div class="tu-chips">' + xs.map(id => '<span class="tu-chip ' + c + '">' + esc(nombre(id)) + "</span>").join("") + "</div>", quien = p.fin ? "Nadie: ha terminado" : !p.turno ? "El programa principal" : nombre(p.turno.id), clase = p.turno && !p.fin ? { tarea: "una tarea", micro: "una microtarea" }[p.turno.tipo] : "";
    const usa = D.pasos.some(x => x.micro.length), tar = D.pasos.some(x => x.tareas.length);
    return '<div class="tu-caja"><div class="tu-barra vino"><span>Los turnos</span><span>' + (tapa ? "" : clase) + '</span></div><div class="tu-ahora"><h6>Ahora le toca a</h6>' + (tapa ? '<div class="tu-ops">' + D.salida.slice(P[k - 1].sal).map(s => s.x).sort().map(x => '<button type="button" class="tu-op" data-o="' + esc(x) + '">' + esc(x) + "</button>").join("") + "</div>" : "<p>" + esc(quien) + "</p>") + "</div>" +
      (usa ? '<div class="tu-cola"><h6>Microtareas: se vacía entera</h6>' + chips(p.micro, "") + "</div>" : "") + (tar ? '<div class="tu-cola"><h6>Tareas: de una en una</h6>' + chips(p.tareas, "t") + "</div>" : "") + salida(p.sal) + "</div>";
  }
  function pinta() {
    const p = P[k]; let t = (C.notas || [])[k] || ""; if (tapado) t = "**Dilo tú.** ¿Qué se escribe ahora?"; else if (dicho !== null) { const bien = D.salida[P[k - 1].sal].x; t = (dicho === bien ? "**Justo.** " : "**Casi.** Es «" + bien + "». ") + t; }
    q(".tu-narr").innerHTML = md(t); q(".tu-escena").innerHTML = tapado ? codigo({ ...P[k - 1], l: 0 }) + pilas(P[k - 1], true) : codigo(p) + (colas ? pilas(p) : reloj(p, k));
    q(".tu-cuenta").textContent = "Paso " + (k + 1) + " de " + (ULT + 1); q(".tu-atras").disabled = k === 0; q(".tu-sigue").disabled = !tapado && k === ULT; q(".tu-sigue").textContent = tapado ? "Verlo" : "Paso ▶"; q(".tu-pred").setAttribute("aria-pressed", String(pred)); MEMO.set(C.archivo, { k, pred });
    const cod = q(".tu-cod"), va = cod.querySelector(".va"); if (va && cod.scrollHeight > cod.clientHeight) cod.scrollTop = va.offsetTop - cod.clientHeight / 2;
  }
  q(".tu-sigue").addEventListener("click", () => { if (tapado) tapado = false; else if (k < ULT) { k++; dicho = null; tapado = pred && colas && escribe(k); } pinta(); });
  q(".tu-atras").addEventListener("click", () => { if (k) k--; tapado = false; dicho = null; pinta(); });
  q(".tu-pred").addEventListener("click", () => { pred = !pred; tapado = false; dicho = null; if (pred && k === ULT) k = 0; pinta(); });
  q(".tu-escena").addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b || !tapado) return; dicho = b.dataset.o; tapado = false; pinta(); q(".tu-sigue").focus(); });
  const proy = q(".tu-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".tu-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".tu-atras").click(); } });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "vista", "titulo", "etiqueta", "idea", "rotulos", "salta", "programa", "notas"].map(n => [n, model.get(n)]));
  if (DATOS.has(C.archivo)) return monta(DATOS.get(C.archivo), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + C.archivo, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(C.archivo, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
