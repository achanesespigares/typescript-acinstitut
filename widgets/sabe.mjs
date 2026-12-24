// sabe.mjs · Lo que el compilador sabe de cada variable, línea a línea (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// No calcula ningún tipo: enseña lo que contestó el compilador (datos/lecturas/*.json, los escribe herramientas/leer.mjs).
// Cada tipo posible es una ficha. En pie: todavía puede ser. Tumbada: aquí ya no.
// Directiva: {"archivo":"datos/lecturas/06-estrechar-2.json","titulo":"…","etiqueta":"…","idea":"…",
//             "notas":{"2":"al leer la línea 2",…},                      por número de línea
//             "corre":{"2":["la primera vez","la segunda"],…},           lo mismo, al ejecutar; lo que falta se escribe solo
//             "traduce":"lo que quiere decir el error",                   si no compila
//             "variables":["caja.dulce"],"empieza":"corre",               opcionales: qué variables enseñar y en qué modo se abre
//             "todo":true,                                                enseñar también las líneas donde aún no hay variables, y el final (nota "0")
//             "conError":true,                                            dejar ejecutar un programa que no compila
//             "alFinal":true                                              leer el programa entero antes de enseñar el error
//             "soloLee":true                                              sin el modo «El programa corre» (los que necesitan una página)
//             "sinFichas":true                                            solo el tipo, sin fichas (cuando el tipo se concreta y no se descarta nada)
const ESTILOS = `
.sb{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --azul:#2B4C8C;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.sb *{ box-sizing:border-box; } .sb p{ margin:0; }
.sb-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .sb-tit{ font:700 18px/1.2 var(--titulo); } .sb-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.sb-idea{ color:var(--sub); max-width:72ch; } .sb code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.sb-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; } .sb-fila.modo{ gap:6px; }
.sb-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .sb-b:hover{ background:var(--suave); } .sb-b:focus-visible, .sb-ficha:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.sb-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .sb-b.prim:hover{ background:var(--oscuro); } .sb-b:disabled{ opacity:.35; cursor:default; } .modo .sb-b{ border-radius:6px; padding:9px 12px; font-size:13px; } .sb-b[aria-pressed=true]{ background:var(--tinta); color:#fff; }
.sb-b[hidden]{ display:none; } .sb-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.sb-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .sb-narr{ min-height:7.6em; } }
.sb-dos{ display:grid; grid-template-columns:minmax(0,1.35fr) minmax(0,1fr); gap:12px; align-items:start; } @container (max-width:640px){ .sb-dos{ grid-template-columns:minmax(0,1fr); } }
.sb-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .sb-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .sb-barra.vino{ background:var(--acento); } .sb-barra.azul{ background:var(--azul); } .sb-barra span:last-child{ font-weight:500; text-align:right; }
.sb-cod{ margin:0; padding:6px 0; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; } .sb-cod > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .sb-cod i{ display:inline-block; width:2ch; margin-right:12px; text-align:right; color:var(--banda); font-style:normal; }
.sb-cod .va{ background:color-mix(in srgb,var(--acento) 20%,#fff); box-shadow:inset 4px 0 0 var(--acento); } .azul .sb-cod .va{ background:color-mix(in srgb,var(--azul) 18%,#fff); box-shadow:inset 4px 0 0 var(--azul); } .sb-cod mark{ background:none; color:inherit; text-decoration:underline wavy var(--acento) 2px; text-underline-offset:4px; }
.sb-var{ padding:10px 12px 12px; } .sb-var + .sb-var{ border-top:1px solid var(--fila); } .sb-var h5{ margin:0 0 8px; display:flex; flex-wrap:wrap; gap:2px 8px; align-items:baseline; font:600 15px/1.35 var(--mono); } .sb-var h5 span{ font-weight:400; color:var(--sub); overflow-wrap:anywhere; } .sb-var.aun h5{ color:var(--banda); font-weight:500; } .sb-var h5:last-child{ margin:0; } .sb-var.nueva{ background:var(--suave); }
.sb-fichas{ display:flex; flex-wrap:wrap; gap:8px; min-height:52px; align-items:flex-end; }
.sb-ficha{ font:600 14px/1.2 var(--mono); height:48px; padding:0 13px; display:grid; place-items:center; border:2px solid var(--acento); background:var(--acento); color:#fff; border-radius:5px 5px 0 0; transform-origin:bottom; transition:transform .35s, background .35s, color .35s; }
.sb-ficha.no{ background:var(--fondo); color:var(--banda); border:1.5px solid var(--filete); transform:perspective(260px) rotateX(48deg); text-decoration:line-through 1.5px; } .sb-ficha.quiza{ background:#fff; color:var(--acento); } .azul .sb-ficha{ background:#fff; color:var(--banda); border:1.5px solid var(--filete); } .azul .sb-ficha.es{ background:var(--azul); border-color:var(--azul); color:#fff; }
button.sb-ficha{ cursor:pointer; } .sb-nada{ color:var(--banda); padding:14px 12px; } .sb-var .vale{ color:var(--azul); font-weight:600; }
.sb-sal{ border-top:2px solid var(--tinta); padding:8px 12px; font:500 13.5px/1.6 var(--mono); } .sb-sal h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .sb-sal p{ min-height:1.6em; overflow-wrap:anywhere; } .sb-sal .mal{ color:var(--acento); font-weight:600; } .sb-sal .aun{ visibility:hidden; }
.sb-dice{ padding:12px; } .sb-dice .orig{ font:500 13.5px/1.55 var(--mono); overflow-wrap:anywhere; } .sb-dice .es{ margin-top:10px; padding-top:10px; border-top:1px solid var(--fila); }
.sb:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .sb:fullscreen .sb-tit{ font-size:26px; } .sb:fullscreen .sb-cod{ font-size:20px; } .sb:fullscreen .sb-ficha{ font-size:20px; height:64px; } .sb:fullscreen .sb-var h5{ font-size:20px; } .sb:fullscreen .sb-sal{ font-size:19px; }
@media (prefers-reduced-motion:reduce){ .sb-ficha{ transition:none; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const lista = xs => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " y " + xs.at(-1);
const CLASE = o => /\[\]$|^Array</.test(o) ? "lista" : /^"/.test(o) ? "string" : /^-?\d/.test(o) ? "number" : /^\{/.test(o) ? "object" : o;   // qué ficha le toca a un valor
// ¿Es esta la ficha de lo que hay? Un literal ("M"), el que vale lo mismo; un objeto con etiqueta, el que se llama como ella; lo demás, por su clase
const TOCA = (o, h) => /^\{/.test(o) ? h.clase === "object" && [...o.matchAll(/(\w+): (true|false|"[^"]*"|-?\d+);/g)].every(([, c, v]) => h.valor.includes(c + ": " + v)) : /^("|-?\d)/.test(o) ? h.valor === o : h.etiqueta ? o.toLowerCase() === h.etiqueta : h.clase === "object" && /^[A-Z]/.test(o) ? true : CLASE(o) === h.clase;
const LLAMA = { error: "un error", string: "un texto", number: "un número", lista: "una lista", boolean: "sí o no", object: "un objeto" };
const MEMO = new Map(), DATOS = new Map();

function monta(D, C, el, clave) {
  const quiere = v => !C.variables || C.variables.includes(v.nombre);
  // Los pasos de cada modo
  const lee = D.lectura.filter(s => C.todo ? s.linea || s.vars.some(quiere) : s.linea && s.vars.some(quiere)).map(s => ({ linea: s.linea, vars: s.vars.filter(quiere) })), roto = D.errores[0];
  if (roto) { const hasta = lee.findIndex(s => s.linea === roto.linea); if (!C.alFinal) lee.splice(hasta + 1); lee.push({ linea: roto.linea, roto: true, vars: C.alFinal ? lee.at(-1).vars : hasta < 0 ? [] : lee[hasta].vars }); }
  const corre = []; let sal = [];
  let ultimo = [];
  for (const e of (roto && !C.conError) || C.soloLee ? [] : D.ejecucion) { if (e.linea === 0) ultimo = Object.entries(e.vars).map(([nombre, x]) => ({ nombre, ...x })).filter(quiere); else if (e.linea) corre.push({ linea: e.linea, vars: Object.entries(e.vars).map(([nombre, x]) => ({ nombre, ...x })).filter(quiere), sal: [...sal] }); else { sal = [...sal, e]; if (corre.length) corre.at(-1).luego = sal; } }
  if (corre.length) corre.push({ fin: true, linea: 0, vars: ultimo, sal });
  const TODAS = []; for (const s of D.lectura) for (const v of s.vars) if (quiere(v) && !TODAS.some(t => t.nombre === v.nombre)) TODAS.push(C.sinFichas ? { ...v, opciones: [] } : v);   // hueco fijo para cada variable
  const NSAL = sal.length;

  el.innerHTML = "<style>" + ESTILOS + '</style><div class="sb" tabindex="-1"><div class="sb-cab"><span class="sb-tit"></span><span class="sb-etq"></span></div><p class="sb-idea"></p>' +
    (corre.length ? '<div class="sb-fila modo" role="group" aria-label="Qué quieres ver"><button type="button" class="sb-b" data-m="lee">El compilador lee</button><button type="button" class="sb-b" data-m="corre">El programa corre</button></div>' : "") +
    '<div class="sb-fila"><button type="button" class="sb-b sb-atras" aria-label="Paso anterior">◀</button><button type="button" class="sb-b prim sb-sigue">Paso ▶</button><button type="button" class="sb-b sb-pred" aria-pressed="false" title="Di tú qué fichas caen antes de verlo">Predicción</button><button type="button" class="sb-b sb-proy" title="Pantalla completa, para clase">Proyectar</button><span class="sb-cuenta"></span></div><p class="sb-narr" aria-live="polite"></p><div class="sb-escena"></div></div>';
  const q = s => el.querySelector(s), raiz = q(".sb");
  q(".sb-tit").textContent = C.titulo || ""; q(".sb-etq").textContent = C.etiqueta || ""; q(".sb-idea").innerHTML = md(C.idea || "");
  let { k, m, pred } = MEMO.get(clave) || { k: 0, m: C.empieza === "corre" && corre.length ? "corre" : "lee", pred: false }, tapado = false, intento = null;
  const pasos = () => m === "lee" ? lee : corre;
  const enPie = v => v.opciones.filter(o => v.quedan.includes(o));

  function nota(s) {
    if (s.roto) return "Aquí se para. El programa **no compila**.";
    if (s.fin) return s.sal.some(x => x.error) ? (roto ? "El programa se ha parado a la mitad. El compilador ya lo había dicho." : "El programa se ha parado a la mitad. Y el compilador no había avisado.") : (C.corre || {})[0] || "Se acabó el programa.";
    if (!s.linea) return (C.notas || {})[0] || "El compilador ha llegado al final sin una queja.";
    const veces = pasos().slice(0, k).filter(x => x.linea === s.linea).length, n = (m === "lee" ? C.notas : C.corre) || {}, t = n[s.linea];
    if (t) return Array.isArray(t) ? t[Math.min(veces, t.length - 1)] : t;
    if (m === "corre") return s.vars.length ? s.vars.map(v => "`" + v.nombre + "` vale `" + v.valor + "`" + (LLAMA[v.clase] ? ", " + LLAMA[v.clase] : "")).join(". ").replace(/^/, "") + "." : D.codigo[s.linea - 1].startsWith("function") ? "Aquí solo se aprende la función. Todavía no se ejecuta." : "Se ejecuta la línea " + s.linea + ".";
    return s.vars.map(v => "`" + v.nombre + "`: " + v.tipo).join(". ") || "El compilador lee la línea " + s.linea + ".";
  }
  function codigo(s) {
    return '<div class="sb-caja"><div class="sb-barra"><span>' + esc(D.programa) + "</span><span>" + (s.linea ? "línea " + s.linea : "final") + '</span></div><pre class="sb-cod" tabindex="0">' + D.codigo.map((l, i) => {
      let t = esc(l); if (s.roto && i + 1 === roto.linea) t = esc(l.slice(0, roto.desde)) + "<mark>" + esc(l.slice(roto.desde, roto.desde + roto.largo)) + "</mark>" + esc(l.slice(roto.desde + roto.largo));
      return '<span class="' + (i + 1 === s.linea ? "va" : "") + '"><i>' + (i + 1) + "</i>" + (t || " ") + "</span>"; }).join("") + "</pre></div>";
  }
  function fichas(v, hoy) {
    if (!hoy) return v.opciones.map(o => '<span class="sb-ficha no" style="visibility:hidden">' + esc(o) + "</span>").join("");
    if (tapado) return v.opciones.map(o => { const cae = intento.has(v.nombre + "|" + o); return '<button type="button" class="sb-ficha ' + (cae ? "no" : "quiza") + '" aria-pressed="' + cae + '" data-f="' + esc(v.nombre + "|" + o) + '">' + esc(o) + "</button>"; }).join("");
    return v.opciones.map(o => '<span class="sb-ficha' + (hoy.quedan.includes(o) ? "" : " no") + '">' + esc(o) + "</span>").join("");
  }
  function sabe(s) {
    if (s.roto) return '<div class="sb-caja"><div class="sb-barra vino"><span>El compilador dice</span><span>TS' + roto.codigo + '</span></div><div class="sb-dice"><p class="orig" lang="en">' + D.errores.filter(e => e.linea === roto.linea).flatMap(e => e.mensaje).map(esc).join("<br>") + '</p><p class="es">' + md(C.traduce || "") + "</p></div></div>";
    return '<div class="sb-caja"><div class="sb-barra vino"><span>Lo que sabe aquí</span><span>antes de ejecutar</span></div>' + TODAS.map(v => { const hoy = s.vars.find(x => x.nombre === v.nombre);
      return '<div class="sb-var' + (hoy ? "" : " aun") + '"><h5>' + esc(v.nombre) + (hoy ? ":" : "") + "<span>" + (!hoy ? pasos().slice(0, k).some(x => x.vars.some(y => y.nombre === v.nombre)) ? "no existe aquí" : "todavía no existe" : tapado ? "¿qué puede ser?" : esc(hoy.tipo)) + "</span></h5>" + (v.opciones.length < 2 ? "" : '<div class="sb-fichas">' + fichas(v, hoy) + "</div>") + "</div>"; }).join("") + "</div>";
  }
  function pasa(s) {
    const escrito = s.luego || s.sal;
    return '<div class="sb-caja azul"><div class="sb-barra azul"><span>Lo que hay aquí</span><span>al ejecutar</span></div>' + TODAS.map(v => { const hoy = s.vars.find(x => x.nombre === v.nombre);
      return '<div class="sb-var' + (hoy ? "" : " aun") + '"><h5>' + esc(v.nombre) + (hoy ? ' <span class="vale">= ' + esc(hoy.valor) + "</span>" : "<span>" + (s.fin ? "ya no existe" : "no existe aquí") + "</span>") + "</h5>" + (v.opciones.length < 2 ? "" : '<div class="sb-fichas">') + (v.opciones.length < 2 ? [] : v.opciones).map(o => '<span class="sb-ficha' + (hoy && TOCA(o, hoy) ? " es" : "") + '"' + (hoy ? "" : ' style="visibility:hidden"') + ">" + esc(o) + "</span>").join("") + (v.opciones.length < 2 ? "" : "</div>") + "</div>"; }).join("") +
      '<div class="sb-sal"><h6>Lo que escribe</h6>' + Array.from({ length: NSAL }, (_, i) => { const x = escrito[i]; return "<p" + (x ? x.error ? ' class="mal"' : "" : ' class="aun"') + ">" + esc(x ? x.error || x.escribe || " " : "·") + "</p>"; }).join("") + "</div></div>";
  }
  function pinta() {
    const P = pasos(), s = P[k];
    let t = nota(s);
    if (tapado) t = "**Dilo tú.** Toca las fichas que ya no pueden ser en la línea " + s.linea + ". Después, pulsa «Comprobar».";
    else if (intento) { const mal = s.vars.flatMap(v => v.opciones.filter(o => v.quedan.includes(o) === intento.has(v.nombre + "|" + o))); t = (mal.length ? "**Casi.** Fíjate en " + lista(mal.map(o => "`" + o + "`")) + ". " : "**Justo.** ") + t; }
    q(".sb-narr").innerHTML = md(t); q(".sb-escena").innerHTML = '<div class="sb-dos' + (m === "corre" ? " azul" : "") + '">' + codigo(s) + (m === "lee" ? sabe(s) : pasa(s)) + "</div>";
    q(".sb-cuenta").textContent = "Paso " + (k + 1) + " de " + P.length; q(".sb-atras").disabled = k === 0; q(".sb-sigue").textContent = tapado ? "Comprobar" : "Paso ▶"; q(".sb-sigue").disabled = !tapado && k === P.length - 1;
    el.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === m))); const pr = q(".sb-pred"); pr.setAttribute("aria-pressed", String(pred)); pr.disabled = m === "corre"; pr.hidden = !TODAS.some(v => v.opciones.length > 1);
    const cod = q(".sb-cod"), va = cod.querySelector(".va"); if (va && cod.scrollHeight > cod.clientHeight) cod.scrollTop = va.offsetTop - cod.clientHeight / 2;
    MEMO.set(clave, { k, m, pred });
  }
  const tapa = () => { const s = pasos()[k]; intento = null; tapado = pred && m === "lee" && !s.roto && k > 0 && s.vars.some(v => v.opciones.length > 1); if (tapado) intento = new Set(); };
  q(".sb-sigue").addEventListener("click", () => { if (tapado) tapado = false; else if (k < pasos().length - 1) { k++; tapa(); } pinta(); });
  q(".sb-atras").addEventListener("click", () => { if (k) k--; tapado = false; intento = null; pinta(); });
  q(".sb-pred").addEventListener("click", () => { pred = !pred; if (!pred) { tapado = false; intento = null; } else if (k === pasos().length - 1) k = 0; pinta(); });
  q(".sb-escena").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b || !tapado) return; const f = b.dataset.f; if (intento.has(f)) intento.delete(f); else intento.add(f); pinta(); const n = [...el.querySelectorAll("[data-f]")].find(x => x.dataset.f === f); if (n) n.focus(); });
  el.querySelectorAll("[data-m]").forEach(b => b.addEventListener("click", () => { m = b.dataset.m; k = 0; tapado = false; intento = null; pinta(); }));
  const proy = q(".sb-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".sb-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".sb-atras").click(); } });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "titulo", "etiqueta", "idea", "notas", "corre", "traduce", "variables", "empieza", "todo", "conError", "alFinal", "soloLee", "sinFichas"].map(n => [n, model.get(n)])), clave = C.archivo + (C.empieza || "");
  if (DATOS.has(C.archivo)) return monta(DATOS.get(C.archivo), C, el, clave);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + C.archivo, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(C.archivo, D); monta(D, C, el, clave); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
