// borra.mjs · Los tipos desaparecen: qué borra Node antes de ejecutar (libro de TypeScript · AC Institut · anywidget para MyST / Jupyter Book 2)
// No decide qué es un tipo: enseña lo que borró Node (datos/borrados/*.json, los escribe herramientas/borra.mjs).
// Directiva: {"archivo":"datos/borrados/14-borrar-1.json","titulo":"…","etiqueta":"…","idea":"…","notas":["antes","al borrar el primer trozo",…,"al final"]}
const ESTILOS = `
.bo{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.bo *{ box-sizing:border-box; } .bo p{ margin:0; }
.bo-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .bo-tit{ font:700 18px/1.2 var(--titulo); } .bo-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.bo-idea{ color:var(--sub); max-width:72ch; } .bo code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; }
.bo-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.bo-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:10px 15px; cursor:pointer; } .bo-b:hover{ background:var(--suave); } .bo button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.bo-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .bo-b.prim:hover{ background:var(--oscuro); } .bo-b:disabled{ opacity:.35; cursor:default; } .bo-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .bo-b[hidden]{ display:none; } .bo-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.bo-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .bo-narr{ min-height:7.6em; } }
.bo-caja{ border:2px solid var(--tinta); background:#fff; min-width:0; } .bo-barra{ background:var(--tinta); color:#fff; padding:7px 12px; font:600 13px/1.25 var(--titulo); display:flex; justify-content:space-between; gap:8px; } .bo-barra.vino{ background:var(--acento); } .bo-barra span:last-child{ font-weight:500; text-align:right; }
.bo-cod{ margin:0; padding:9px 12px; font:400 13.5px/1.75 var(--mono); overflow:auto; background:var(--fondo); border:0; border-radius:0; white-space:pre; } .bo-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:1px 2px; margin:0 -2px; }.bo-escena{ display:grid; gap:12px; align-items:start; } .bo-cod{ padding:6px 0; } .bo-cod > span{ display:block; white-space:pre; padding:0 12px; min-width:max-content; } .bo-cod i{ display:inline-block; width:2ch; margin-right:12px; text-align:right; color:var(--banda); font-style:normal; }
.bo-sal{ border-top:2px solid var(--tinta); padding:8px 12px; font:500 13.5px/1.6 var(--mono); } .bo-sal h6{ margin:0 0 2px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); } .bo-sal p{ min-height:1.6em; overflow-wrap:anywhere; } .bo-sal .aun{ visibility:hidden; } .bo-sal small{ font:500 12.5px var(--mono); color:var(--banda); margin-right:8px; }
.bo-cod .tipo{ background:color-mix(in srgb,var(--acento) 16%,#fff); color:var(--acento); border-radius:3px; } .bo-cod .cae{ background:var(--acento); color:#fff; border-radius:3px; } .bo-cod .ido{ color:transparent; background:repeating-linear-gradient(90deg,var(--fila) 0 3px,transparent 3px 6px) 0 62%/auto 1px repeat-x; } .bo-cod span span{ transition:color .35s, background-color .35s; }
.bo:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .bo:fullscreen .bo-tit{ font-size:26px; } .bo:fullscreen :is(.bo-cod,.bo-sal){ font-size:20px; } @media (prefers-reduced-motion:reduce){ .bo-cod span span{ transition:none; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();

function monta(D, C, el) {
  const N = D.borrado.length, ULT = N + 1, letras = D.borrado.reduce((s, [a, b]) => s + D.antes.slice(a, b).replace(/\s/g, "").length, 0), total = D.antes.replace(/\s/g, "").length;
  let k = MEMO.get(C.archivo) || 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="bo" tabindex="-1"><div class="bo-cab"><span class="bo-tit"></span><span class="bo-etq"></span></div><p class="bo-idea"></p>' +
    '<div class="bo-fila"><button type="button" class="bo-b bo-atras" aria-label="Paso anterior">◀</button><button type="button" class="bo-b prim bo-sigue">Paso ▶</button><button type="button" class="bo-b bo-proy" title="Pantalla completa, para clase">Proyectar</button><span class="bo-cuenta"></span></div><p class="bo-narr" aria-live="polite"></p><div class="bo-escena"></div></div>';
  const q = s => el.querySelector(s), raiz = q(".bo");
  q(".bo-tit").textContent = C.titulo || ""; q(".bo-etq").textContent = C.etiqueta || ""; q(".bo-idea").innerHTML = md(C.idea || "");
  function codigo() {
    // Cada trozo, con su clase, sin salirse nunca de su línea
    let sal = [], pos = 0; const clase = i => i + 1 === k ? "cae" : i + 1 < k ? "ido" : "tipo", mete = (t, c) => t.split("\n").forEach((x, i) => { if (i || !sal.length) sal.push(""); if (x) sal[sal.length - 1] += c ? '<span class="' + c + '">' + esc(x) + "</span>" : esc(x); });
    D.borrado.forEach(([a, b], i) => { mete(D.antes.slice(pos, a)); mete(D.antes.slice(a, b), clase(i)); pos = b; }); mete(D.antes.slice(pos));
    return sal.map((l, i) => "<span><i>" + (i + 1) + "</i>" + (l || " ") + "</span>").join("");
  }
  function pinta() {
    const fin = k === ULT; q(".bo-narr").innerHTML = md((C.notas || [])[k] || "");
    q(".bo-escena").innerHTML = '<div class="bo-caja"><div class="bo-barra' + (fin ? "" : " vino") + '"><span>' + (fin ? "Lo que se ejecuta: JavaScript" : esc(D.programa)) + "</span><span>" + (fin ? "borrados " + letras + " caracteres de " + total : "en color, los tipos") + '</span></div><pre class="bo-cod" tabindex="0">' + codigo() + '</pre><div class="bo-sal"><h6>Lo que escribe</h6>' + D.escribe.map(x => '<p class="' + (fin ? "" : "aun") + '">' + esc(x) + "</p>").join("") + "</div></div>";
    q(".bo-cuenta").textContent = "Paso " + (k + 1) + " de " + (ULT + 1); q(".bo-atras").disabled = k === 0; q(".bo-sigue").disabled = fin; MEMO.set(C.archivo, k);
    const cod = q(".bo-cod"), cae = cod.querySelector(".cae"); if (cae && cae.offsetLeft + cae.offsetWidth > cod.clientWidth) cod.scrollLeft = cae.offsetLeft - 40;
  }
  q(".bo-sigue").addEventListener("click", () => { if (k < ULT) k++; pinta(); }); q(".bo-atras").addEventListener("click", () => { if (k) k--; pinta(); });
  const proy = q(".bo-proy");
  if (!document.fullscreenEnabled || !raiz.requestFullscreen) proy.remove();
  else proy.addEventListener("click", () => { document.fullscreenElement || (raiz.getRootNode() || {}).fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen().then(() => raiz.focus()).catch(() => {}); });
  raiz.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "ArrowRight") { e.preventDefault(); q(".bo-sigue").click(); } if (e.key === "ArrowLeft") { e.preventDefault(); q(".bo-atras").click(); } });
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["archivo", "titulo", "etiqueta", "idea", "notas"].map(n => [n, model.get(n)]));
  if (DATOS.has(C.archivo)) return monta(DATOS.get(C.archivo), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + C.archivo, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(C.archivo, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + C.archivo + "): " + e.message; });
}
export default { render };
