/* Objetos prontos: cada função cria um <g> com a origem no centro do objeto. Sem dependência de cena: basta Art.
   Global Props. Copie e adapte; quase nenhum objeto de filme novo sai igual. */
window.Props = (function () {
  const { el, rng, lin, ticks, pill, star4, scallops } = Art;
  let n = 0;
  const uid = () => "pr" + ++n;

  /* palavra de verdade, como objeto: letra branca com volume chapado */
  function palavra(p, txt, o) {
    o = o || {};
    const g = el("g", {}, p);
    const size = o.size || 72;
    const base = { "font-family": "Montserrat", "font-weight": o.peso || 800, "font-size": size, "text-anchor": o.ancora || "middle", "letter-spacing": "-0.01em" };
    const prof = o.prof == null ? Math.round(size * 0.07) : o.prof;
    if (prof) {
      const s = el("text", Object.assign({ x: 0, y: size * 0.35 + prof, fill: o.sombra || "#0d0a52" }, base), g);
      s.textContent = txt;
    }
    const t = el("text", Object.assign({ x: 0, y: size * 0.35, fill: o.cor || "#ffffff" }, base), g);
    t.textContent = txt;
    g.texto = t;
    return g;
  }
  function balao(p, txt, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 40 + txt.length * (o.size || 40) * 0.64;
    const h = o.h || (o.size || 40) * 2.1;
    const lado = o.lado || 1;
    const cor = o.cor || "#ffffff";
    const d = `M ${-w / 2 + 34} ${-h / 2} H ${w / 2 - 34} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 34} V ${h / 2 - 34} Q ${w / 2} ${h / 2} ${w / 2 - 34} ${h / 2} H ${lado * 40 + 26} L ${lado * 20} ${h / 2 + 44} L ${lado * 40 - 26} ${h / 2} H ${-w / 2 + 34} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 34} V ${-h / 2 + 34} Q ${-w / 2} ${-h / 2} ${-w / 2 + 34} ${-h / 2} Z`;
    el("path", { d, fill: o.sombra || "#0d0a52", transform: "translate(0,7)" }, g);
    el("path", { d, fill: cor }, g);
    if (txt) {
      const t = el("text", { x: 0, y: (o.size || 40) * 0.36, fill: o.tinta || "#0d0a52", "font-family": "Montserrat", "font-weight": 800, "font-size": o.size || 40, "text-anchor": "middle" }, g);
      t.textContent = txt;
    }
    return g;
  }
  function caneca(p, cor) {
    const g = el("g", {}, p);
    el("path", { d: "M 44 -24 C 84 -28, 84 28, 40 26", fill: "none", stroke: cor || "#fff0f9", "stroke-width": 14 }, g);
    el("path", { d: "M -50 -46 L 50 -46 L 42 44 C 40 56, -40 56, -42 44 Z", fill: cor || "#fff0f9" }, g);
    el("path", { d: "M -50 -46 L -30 -46 L -22 52 C -32 52, -40 50, -42 44 Z", fill: "#ffc4ea", opacity: 0.9 }, g);
    el("ellipse", { cx: 0, cy: -46, rx: 50, ry: 13, fill: "#5a2a1e" }, g);
    el("ellipse", { cx: -8, cy: -48, rx: 26, ry: 5, fill: "#a64d38" }, g);
    return g;
  }
  function fone(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 200;
    const h = o.h || 380;
    el("rect", { x: -w / 2 - 4, y: -h / 2 - 6, width: w + 8, height: h + 12, rx: w * 0.15, fill: o.rim || "#7df0ff" }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: w * 0.14, fill: o.casca || "#0d0a52" }, g);
    const tela = el("g", {}, g);
    el("rect", { x: -w / 2 + 12, y: -h / 2 + 22, width: w - 24, height: h - 44, rx: w * 0.07, fill: o.tela || "#3a55d8" }, tela);
    el("rect", { x: -18, y: -h / 2 + 8, width: 36, height: 7, rx: 3.5, fill: "#3a2fa8" }, g);
    g.tela = tela;
    g.w = w;
    g.h = h;
    return g;
  }
  function prancheta(p) {
    const g = el("g", {}, p);
    el("rect", { x: -84, y: -112, width: 168, height: 224, rx: 14, fill: "#7a3a12" }, g);
    el("rect", { x: -70, y: -92, width: 140, height: 192, rx: 6, fill: "#fff7e0" }, g);
    el("rect", { x: -38, y: -126, width: 76, height: 32, rx: 8, fill: "#c9c9e6" }, g);
    [[-60], [-22], [16], [54]].forEach((q) => {
      el("rect", { x: -50, y: q[0] - 8, width: 18, height: 18, rx: 4, fill: "none", stroke: "#3a2fa8", "stroke-width": 4 }, g);
      pill(g, 16, q[0], 72, 7, 0, "#c9c9e6", 1);
    });
    return g;
  }
  function visto(p, cor, s) {
    const g = el("g", { transform: s ? `scale(${s})` : "" }, p);
    el("path", { d: "M -46 4 L -14 36 L 50 -40", fill: "none", stroke: "#0d0a52", "stroke-width": 24, "stroke-linecap": "round", "stroke-linejoin": "round", transform: "translate(0,5)" }, g);
    el("path", { d: "M -46 4 L -14 36 L 50 -40", fill: "none", stroke: cor || "#ffe14a", "stroke-width": 18, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }
  function xis(p, cor) {
    const g = el("g", {}, p);
    ["M -38 -38 L 38 38", "M 38 -38 L -38 38"].forEach((d) => {
      el("path", { d, stroke: "#0d0a52", "stroke-width": 24, "stroke-linecap": "round", transform: "translate(0,5)" }, g);
      el("path", { d, stroke: cor || "#ff3f6e", "stroke-width": 18, "stroke-linecap": "round" }, g);
    });
    return g;
  }
  function carimbo(p) {
    const g = el("g", {}, p);
    el("rect", { x: -74, y: 20, width: 148, height: 36, rx: 8, fill: "#c2185b" }, g);
    el("rect", { x: -74, y: 44, width: 148, height: 14, rx: 6, fill: "#7a1250" }, g);
    el("rect", { x: -26, y: -40, width: 52, height: 64, rx: 10, fill: "#7a3a12" }, g);
    el("circle", { cx: 0, cy: -66, r: 40, fill: "#a64d38" }, g);
    el("circle", { cx: -12, cy: -78, r: 11, fill: "#ffc98a" }, g);
    return g;
  }
  function relogio(p) {
    const g = el("g", {}, p);
    [-1, 1].forEach((s) => {
      el("circle", { cx: s * 66, cy: -112, r: 34, fill: "#ff3f6e" }, g);
      el("rect", { x: s * 66 - 5, y: -92, width: 10, height: 26, fill: "#7a1250", transform: `rotate(${s * 24} ${s * 66} -92)` }, g);
    });
    [-1, 1].forEach((s) => el("path", { d: `M ${s * 66} 96 L ${s * 86} 134`, stroke: "#7a1250", "stroke-width": 16, "stroke-linecap": "round" }, g));
    el("circle", { r: 118, cy: 0, fill: "#ffe3a0", transform: "translate(3,-4)" }, g);
    el("circle", { r: 118, fill: "#ff3f6e" }, g);
    el("circle", { r: 96, fill: "#fff7e0" }, g);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283;
      el("circle", { cx: Math.cos(a) * 80, cy: Math.sin(a) * 80, r: i % 3 ? 3.5 : 6, fill: "#3a0a2e" }, g);
    }
    const hora = el("rect", { x: -6, y: -50, width: 12, height: 56, rx: 6, fill: "#3a0a2e" }, g);
    const min = el("rect", { x: -4.5, y: -74, width: 9, height: 80, rx: 4.5, fill: "#7a1250" }, g);
    el("circle", { r: 9, fill: "#3a0a2e" }, g);
    g.setHora = (h, m) => {
      hora.setAttribute("transform", `rotate(${h * 30 + m * 0.5})`);
      min.setAttribute("transform", `rotate(${m * 6})`);
    };
    g.setHora(6, 0);
    return g;
  }
  function calendario(p, txt, o) {
    o = o || {};
    const g = el("g", {}, p);
    el("rect", { x: -130, y: -130, width: 260, height: 260, rx: 20, fill: "#fff7e0" }, g);
    el("rect", { x: -130, y: -130, width: 260, height: 74, rx: 20, fill: o.cor || "#c2150f" }, g);
    el("rect", { x: -130, y: -80, width: 260, height: 24, fill: o.cor || "#c2150f" }, g);
    [-70, 70].forEach((x) => el("rect", { x: x - 8, y: -150, width: 16, height: 44, rx: 8, fill: "#3a0a2e" }, g));
    const t = el("text", { x: 0, y: 40, fill: "#3a0a2e", "font-family": "Montserrat", "font-weight": 800, "font-size": o.size || 60, "text-anchor": "middle" }, g);
    t.textContent = txt;
    return g;
  }
  function caixa(p, txt, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 170;
    const h = o.h || 120;
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: o.cor || "#c9631c" }, g);
    el("rect", { x: -w / 2, y: h * 0.1, width: w, height: h * 0.4, rx: 8, fill: o.esc || "#a64d13" }, g);
    el("rect", { x: -16, y: -h / 2, width: 32, height: h, fill: "#f7ed31", opacity: 0.85 }, g);
    if (txt) {
      const t = el("text", { x: 0, y: 14, fill: "#fff7e0", "font-family": "Montserrat", "font-weight": 800, "font-size": o.size || 44, "text-anchor": "middle" }, g);
      t.textContent = txt;
    }
    return g;
  }
  function balanca(p) {
    const g = el("g", {}, p);
    el("rect", { x: -12, y: -190, width: 24, height: 330, rx: 10, fill: "#ffc98a" }, g);
    el("path", { d: "M -90 140 C -80 110, 80 110, 90 140 Z", fill: "#a64d38" }, g);
    const braco = el("g", { transform: "translate(0 -180)" }, g);
    el("rect", { x: -220, y: -10, width: 440, height: 20, rx: 10, fill: "#ffc98a" }, braco);
    el("circle", { r: 20, fill: "#a64d38" }, braco);
    const pratos = [-210, 210].map((x) => {
      const pg = el("g", { transform: `translate(${x} 0)` }, braco);
      el("path", { d: "M 0 0 L -70 110 M 0 0 L 70 110", stroke: "#ffc98a", "stroke-width": 5 }, pg);
      el("path", { d: "M -84 110 C -70 150, 70 150, 84 110 Z", fill: "#e89453" }, pg);
      return pg;
    });
    g.braco = braco;
    g.pratos = pratos;
    return g;
  }
  function espelho(p) {
    const g = el("g", {}, p);
    el("ellipse", { cx: 0, cy: 0, rx: 176, ry: 262, fill: "#ffc98a", transform: "translate(4,-5)" }, g);
    el("ellipse", { cx: 0, cy: 0, rx: 176, ry: 262, fill: "#7a3a12" }, g);
    const id = uid();
    el("ellipse", { cx: 0, cy: 0, rx: 150, ry: 236, fill: lin(p.ownerSVGElement || p, id, -100, -200, 100, 200, [[0, "#7df0ff"], [1, "#3a55d8"]]) }, g);
    pill(g, -66, -110, 90, 14, -56, "#ffffff", 0.7);
    pill(g, -92, -46, 26, 10, -74, "#ffffff", 0.6);
    return g;
  }
  function porta(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    el("rect", { x: -116, y: -290, width: 232, height: 300, rx: 16, fill: o.batente || "#ffc98a" }, g);
    el("rect", { x: -100, y: -274, width: 200, height: 284, rx: 8, fill: o.cor || "#7a0f3e" }, g);
    el("rect", { x: -76, y: -250, width: 152, height: 100, rx: 8, fill: o.esc || "#5a0a30" }, g);
    el("rect", { x: -76, y: -130, width: 152, height: 116, rx: 8, fill: o.esc || "#5a0a30" }, g);
    el("circle", { cx: 72, cy: -130, r: 11, fill: "#ffe14a" }, g);
    return g;
  }
  function ampulheta(p) {
    const g = el("g", {}, p);
    el("rect", { x: -90, y: -146, width: 180, height: 24, rx: 12, fill: "#a64d13" }, g);
    el("rect", { x: -90, y: 122, width: 180, height: 24, rx: 12, fill: "#a64d13" }, g);
    const d = "M -70 -124 C -70 -60, -14 -30, -14 0 C -14 30, -70 60, -70 124 L 70 124 C 70 60, 14 30, 14 0 C 14 -30, 70 -60, 70 -124 Z";
    el("path", { d, fill: "#e0fbff", opacity: 0.55 }, g);
    const id = uid();
    const cp = el("clipPath", { id }, Art.defsOf(p.ownerSVGElement || p));
    el("path", { d }, cp);
    const a = el("g", { "clip-path": `url(#${id})` }, g);
    const cima = el("rect", { x: -80, y: -70, width: 160, height: 70, fill: "#ffb01f" }, a);
    const baixo = el("rect", { x: -80, y: 90, width: 160, height: 40, fill: "#ffb01f" }, a);
    const fio = el("rect", { x: -3, y: 0, width: 6, height: 124, fill: "#ffb01f" }, a);
    g.setU = (u) => {
      const yc = -90 + u * 90;
      cima.setAttribute("y", yc.toFixed(1));
      cima.setAttribute("height", (Math.max(0, -yc)).toFixed(1));
      const hb = 20 + u * 84;
      baixo.setAttribute("y", (124 - hb).toFixed(1));
      baixo.setAttribute("height", hb.toFixed(1));
      fio.setAttribute("opacity", u < 0.99 ? 1 : 0);
    };
    pill(g, -46, -96, 34, 8, 66, "#ffffff", 0.8);
    return g;
  }
  function livro(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    el("path", { d: "M -130 -86 C -70 -106, -20 -100, 0 -78 C 20 -100, 70 -106, 130 -86 L 130 88 C 70 70, 20 76, 0 96 C -20 76, -70 70, -130 88 Z", fill: o.capa || "#2c1aa6" }, g);
    el("path", { d: "M -118 -78 C -66 -94, -20 -88, 0 -68 L 0 84 C -20 66, -66 60, -118 74 Z", fill: "#fff7e0" }, g);
    el("path", { d: "M 118 -78 C 66 -94, 20 -88, 0 -68 L 0 84 C 20 66, 66 60, 118 74 Z", fill: "#f4e6c0" }, g);
    [-50, -20, 10, 40].forEach((y) => {
      pill(g, -60, y, 80, 6, -3, "#c9b8a0", 1);
      pill(g, 60, y, 80, 6, 3, "#c9b8a0", 1);
    });
    return g;
  }
  function sofa(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    const a = o.cor || "#392999";
    const b = o.esc || "#1a0547";
    el("rect", { x: -320, y: -210, width: 640, height: 190, rx: 44, fill: "#7a6ad0", transform: "translate(4,-5)" }, g);
    el("rect", { x: -320, y: -210, width: 640, height: 190, rx: 44, fill: a }, g);
    [-152, 152].forEach((x) => el("rect", { x: x - 136, y: -196, width: 272, height: 156, rx: 28, fill: "#4a3ab0" }, g));
    el("rect", { x: -342, y: -60, width: 684, height: 110, rx: 34, fill: "#4a3ab0" }, g);
    [-340, 340].forEach((x) => el("rect", { x: x - 58, y: -140, width: 116, height: 190, rx: 46, fill: a }, g));
    el("rect", { x: -342, y: 10, width: 684, height: 44, rx: 20, fill: b }, g);
    [-270, 270].forEach((x) => el("rect", { x: x - 16, y: 48, width: 32, height: 36, rx: 8, fill: "#120330" }, g));
    return g;
  }
  function trofeu(p, cor) {
    const g = el("g", {}, p);
    const c1 = cor || "#ffe14a";
    el("path", { d: "M -60 -70 C -110 -70, -110 10, -44 12", fill: "none", stroke: c1, "stroke-width": 14 }, g);
    el("path", { d: "M 60 -70 C 110 -70, 110 10, 44 12", fill: "none", stroke: c1, "stroke-width": 14 }, g);
    el("path", { d: "M -66 -90 L 66 -90 C 66 -10, 40 26, 12 34 L 12 70 L -12 70 L -12 34 C -40 26, -66 -10, -66 -90 Z", fill: c1 }, g);
    el("path", { d: "M -66 -90 L -34 -90 C -34 -20, -22 18, -6 34 C -40 26, -66 -10, -66 -90 Z", fill: "#fff6b0", opacity: 0.9 }, g);
    el("rect", { x: -46, y: 68, width: 92, height: 24, rx: 8, fill: "#8a3a08" }, g);
    return g;
  }
  function urna(p) {
    const g = el("g", {}, p);
    el("rect", { x: -150, y: -130, width: 300, height: 240, rx: 18, fill: "#fff0c0", transform: "translate(3,-4)" }, g);
    el("rect", { x: -150, y: -130, width: 300, height: 240, rx: 18, fill: "#631c07" }, g);
    el("rect", { x: -150, y: -130, width: 300, height: 44, rx: 18, fill: "#8a510c" }, g);
    el("rect", { x: -86, y: -118, width: 172, height: 16, rx: 8, fill: "#071e1c" }, g);
    ticks(g, 14, [-130, -70, 130, 90], { color: "#8a510c", len: 12, width: 4, opacity: 0.8, angle: 0 }, 3);
    return g;
  }
  function escudo(p, cor) {
    const g = el("g", {}, p);
    const d = "M 0 -92 C 34 -74, 58 -70, 80 -70 C 84 -8, 70 56, 0 96 C -70 56, -84 -8, -80 -70 C -58 -70, -34 -74, 0 -92 Z";
    el("path", { d, fill: "#e0fbff", transform: "translate(3,-4)" }, g);
    el("path", { d, fill: cor || "#3a55d8" }, g);
    el("path", { d: "M 0 -92 C -34 -74, -58 -70, -80 -70 C -84 -8, -70 56, 0 96 Z", fill: "#7df0ff", opacity: 0.45 }, g);
    return g;
  }
  function montanha(p) {
    const g = el("g", {}, p);
    el("path", { d: "M -130 90 L -30 -80 C -20 -96, -6 -96, 6 -80 L 130 90 Z", fill: "#3a55d8" }, g);
    el("path", { d: "M -30 -80 C -20 -96, -6 -96, 6 -80 L 34 -40 L 12 -22 L -6 -44 L -24 -22 L -52 -44 Z", fill: "#e0fbff" }, g);
    return g;
  }
  function lapis(p) {
    const g = el("g", {}, p);
    el("rect", { x: -18, y: -150, width: 36, height: 220, rx: 6, fill: "#ffb01f" }, g);
    el("rect", { x: -18, y: -150, width: 12, height: 220, fill: "#ffe14a" }, g);
    el("path", { d: "M -18 70 L 18 70 L 0 112 Z", fill: "#ffe3a0" }, g);
    el("path", { d: "M -7 96 L 7 96 L 0 112 Z", fill: "#3a0a2e" }, g);
    el("rect", { x: -18, y: -180, width: 36, height: 30, rx: 8, fill: "#ff5a8f" }, g);
    el("rect", { x: -18, y: -156, width: 36, height: 10, fill: "#c9c9e6" }, g);
    return g;
  }
  function papel(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 260;
    const h = o.h || 330;
    el("rect", { x: -w / 2, y: -h / 2 + 7, width: w, height: h, rx: 10, fill: "#0d0a52", opacity: 0.6 }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: "#fff7e0" }, g);
    for (let i = 0; i < 5; i++) pill(g, 0, -h / 2 + 50 + i * ((h - 90) / 5), w - 60, 7, 0, "#e6d6b0", 1);
    return g;
  }
  /* sombra viva: o monstro do medo e a voz cruel. s cresce com o medo */
  function monstro(p, svg, id, o) {
    o = o || {};
    const g = el("g", {}, p);
    const c1 = o.c1 || "#0a0540";
    const c2 = o.c2 || "#1f1468";
    const corpo = el("g", {}, g);
    const d = "M -150 150 C -190 60, -170 -60, -110 -130 C -70 -176, 70 -176, 110 -130 C 170 -60, 190 60, 150 150 C 124 124, 100 124, 76 152 C 56 122, 26 122, 0 154 C -26 122, -56 122, -76 152 C -100 124, -124 124, -150 150 Z";
    el("path", { d, fill: o.rim || "#4fa8ff", transform: "translate(5,-6)" }, corpo);
    el("path", { d, fill: lin(svg, id + "-mg", 0, -170, 0, 150, [[0, c2], [1, c1]]) }, corpo);
    [[-118, -60], [118, -80]].forEach((q) => pill(corpo, q[0], q[1], 40, 12, q[0] < 0 ? 66 : -66, c2, 1));
    const olhos = [[-52, -44, 34], [54, -48, 30]].map((q, i) => Art.eye(corpo, svg, id + "-o" + i, q[0], q[1], q[2], { ring: o.anel || "#ff3f6e", socket: "#000118", lid: c2, brow: "#000118", bloom: o.anel || "#ff3f6e", bloomOp: 0.4 }));
    const boca = el("path", { fill: "#000118" }, corpo);
    const dentes = el("g", { fill: "#fffbe0" }, corpo);
    [-44, -14, 16, 46].forEach((x) => el("path", { d: `M ${x - 11} 26 L ${x} 50 L ${x + 11} 26 Z` }, dentes));
    g.corpo = corpo;
    g.set = (T, lk, abre, bravo) => {
      olhos[0].set(lk[0], lk[1], 0.2, bravo == null ? 20 : bravo);
      olhos[1].set(lk[0], lk[1], 0.2, -(bravo == null ? 20 : bravo));
      const a = abre == null ? 0.4 : abre;
      boca.setAttribute("d", `M -70 24 Q 0 ${(10 - 8 * a).toFixed(1)} 70 24 Q 40 ${(40 + a * 90).toFixed(1)} 0 ${(44 + a * 90).toFixed(1)} Q -40 ${(40 + a * 90).toFixed(1)} -70 24 Z`);
    };
    g.set(0, [0, 0], 0.4);
    return g;
  }
  function megafone(p, cor) {
    const g = el("g", {}, p);
    el("path", { d: "M -70 -22 L 70 -86 C 90 -90, 90 90, 70 86 L -70 22 Z", fill: cor || "#ff3f6e" }, g);
    el("ellipse", { cx: 76, cy: 0, rx: 18, ry: 88, fill: "#000118" }, g);
    el("rect", { x: -100, y: -24, width: 44, height: 48, rx: 10, fill: "#7a1250" }, g);
    return g;
  }
  function chave(p) {
    const g = el("g", {}, p);
    el("rect", { x: -14, y: -40, width: 28, height: 150, rx: 12, fill: "#c9c9e6" }, g);
    el("path", { d: "M -36 -66 C -40 -100, -14 -110, -14 -110 L -14 -72 L 14 -72 L 14 -110 C 14 -110, 40 -100, 36 -66 C 30 -34, -30 -34, -36 -66 Z", fill: "#c9c9e6" }, g);
    return g;
  }
  function cabana(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    el("path", { d: "M -106 0 L -96 130 L 96 130 L 106 0 Z", fill: o.parede || "#a64d38" }, g);
    el("path", { d: "M -36 130 L -36 54 C -36 30, 36 30, 36 54 L 36 130 Z", fill: "#01062e" }, g);
    el("path", { d: "M -150 20 C -80 -60, -30 -110, 0 -130 C 30 -110, 80 -60, 150 20 C 90 6, -90 6, -150 20 Z", fill: o.teto || "#edc32e" }, g);
    for (let i = 0; i < 6; i++) el("path", { d: `M ${-120 + i * 48} 14 L ${-60 + i * 24} -60`, stroke: "#a97a1c", "stroke-width": 5, "stroke-linecap": "round" }, g);
    return g;
  }
  function tijolo(p, txt, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 180;
    el("rect", { x: -w / 2, y: -38, width: w, height: 76, rx: 10, fill: o.rim || "#fff6b0", transform: "translate(2,-3)" }, g);
    el("rect", { x: -w / 2, y: -38, width: w, height: 76, rx: 10, fill: o.cor || "#ffb01f" }, g);
    el("rect", { x: -w / 2, y: 6, width: w, height: 32, rx: 8, fill: o.esc || "#f0701a" }, g);
    if (txt) {
      const t = el("text", { x: 0, y: 12, fill: o.tinta || "#3a0a2e", "font-family": "Montserrat", "font-weight": 800, "font-size": o.size || 32, "text-anchor": "middle" }, g);
      t.textContent = txt;
    }
    return g;
  }
  function janela(p, cores, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 210;
    const h = o.h || 290;
    el("rect", { x: -w / 2 - 12, y: -h / 2 - 12, width: w + 24, height: h + 24, rx: 26, fill: o.moldura || "#ffffff" }, g);
    const id = uid();
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: lin(p.ownerSVGElement || p, id, 0, -h / 2, 0, h / 2, cores.map((c, i) => [i / (cores.length - 1), c])) }, g);
    return g;
  }
  function pista(p, svg, o) {
    o = o || {};
    const g = el("g", {}, p);
    const n = o.n || 6;
    for (let i = 0; i < n; i++) {
      const y = i * (o.h || 44);
      el("rect", { x: -1400, y, width: 2800, height: (o.h || 44) - 6, fill: o.cor || "#a31a4e" }, g);
      for (let k = 0; k < 16; k++) el("rect", { x: -1400 + k * 190, y: y + (o.h || 44) * 0.42, width: 90, height: 5, rx: 2.5, fill: "#ffc98a", opacity: 0.7 }, g);
    }
    return g;
  }
  function cartao(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 130;
    const h = o.h || 130;
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill: o.fundo || "#7818d5" }, g);
    el("circle", { cx: -w * 0.18, cy: -h * 0.08, r: w * 0.2, fill: o.a || "#ffb03a" }, g);
    el("rect", { x: -w / 2 + 12, y: h * 0.18, width: w * 0.5, height: 8, rx: 4, fill: o.b || "#ffc98a" }, g);
    el("rect", { x: -w / 2 + 12, y: h * 0.32, width: w * 0.32, height: 8, rx: 4, fill: o.b || "#ffc98a" }, g);
    return g;
  }
  function coracao(p, cor) {
    const g = el("g", {}, p);
    el("path", { d: "M 0 32 C -54 2, -48 -36, -19 -36 C -9 -36, -3 -30, 0 -21 C 3 -30, 9 -36, 19 -36 C 48 -36, 54 2, 0 32 Z", fill: cor || "#ff3f6e" }, g);
    pill(g, -22, -19, 17, 7, -28, "#fff0f6", 0.95);
    return g;
  }
  function moedaProva(p, cor) {
    const g = el("g", {}, p);
    el("circle", { r: 40, fill: "#8a3a08", cy: 5 }, g);
    el("circle", { r: 40, fill: cor || "#ffb01f" }, g);
    el("circle", { r: 30, fill: "#ffe14a" }, g);
    el("path", { d: "M -16 2 L -4 14 L 18 -12", fill: "none", stroke: "#8a3a08", "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }
  /* poça de ouro, largura 200 em escala 1 */
  function poca(p, cores) {
    const L = cores || { l1: "#ffe14a", l2: "#ffb01f", l3: "#f0701a", brilho: "#fff6b0" };
    const g = el("g", {}, p);
    el("ellipse", { rx: 100, ry: 24, cy: 4, fill: L.l3 }, g);
    el("ellipse", { rx: 96, ry: 21, fill: L.l2 }, g);
    el("ellipse", { rx: 74, ry: 14, cy: -3, fill: L.l1 }, g);
    pill(g, -30, -7, 40, 5, 0, L.brilho, 0.95);
    pill(g, 20, -9, 12, 4, 0, L.brilho, 0.8);
    return g;
  }
  function oculos(p, cor) {
    const g = el("g", {}, p);
    const c1 = cor || "#0d0a52";
    el("path", { d: "M -96 -18 L -8 -18 C -8 18, -26 30, -52 30 C -80 30, -96 14, -96 -18 Z", fill: c1 }, g);
    el("path", { d: "M 14 -18 L 96 -18 C 96 14, 80 28, 56 28 C 30 28, 14 16, 14 -18 Z", fill: c1 }, g);
    el("rect", { x: -106, y: -24, width: 212, height: 12, rx: 6, fill: c1 }, g);
    pill(g, -66, -6, 28, 6, -24, "#ffffff", 0.75);
    pill(g, 42, -6, 24, 6, -24, "#ffffff", 0.75);
    return g;
  }
  function envelope(p, cor) {
    const g = el("g", {}, p);
    el("rect", { x: -76, y: -50, width: 152, height: 100, rx: 10, fill: "#0d0a52", transform: "translate(0,6)" }, g);
    el("rect", { x: -76, y: -50, width: 152, height: 100, rx: 10, fill: cor || "#fff4c2" }, g);
    el("path", { d: "M -74 -46 L 0 12 L 74 -46", fill: "none", stroke: "#e6c98a", "stroke-width": 7, "stroke-linejoin": "round" }, g);
    return g;
  }
  function mesa(p, o) {
    o = o || {};
    const g = el("g", {}, p);
    const w = o.w || 460;
    el("rect", { x: -w / 2, y: -20, width: w, height: 34, rx: 12, fill: o.rim || "#ff8ad0", transform: "translate(0,-5)" }, g);
    el("rect", { x: -w / 2, y: -20, width: w, height: 34, rx: 12, fill: o.cor || "#5a0a7c" }, g);
    [-w / 2 + 40, w / 2 - 40].forEach((x) => el("rect", { x: x - 12, y: 8, width: 24, height: o.alt || 150, rx: 8, fill: o.pe || "#3a0458" }, g));
    if (o.laptop !== false) {
      const l = el("g", { transform: "translate(-80 -22)" }, g);
      el("rect", { x: -84, y: -116, width: 168, height: 112, rx: 10, fill: "#1c0238" }, l);
      el("rect", { x: -72, y: -104, width: 144, height: 88, rx: 6, fill: "#7df0ff" }, l);
      pill(l, -20, -78, 80, 8, 0, "#2f9dff", 1);
      pill(l, -30, -56, 60, 8, 0, "#2f9dff", 1);
      el("rect", { x: -100, y: -6, width: 200, height: 12, rx: 6, fill: "#c9b8ff" }, l);
    }
    return g;
  }
  function regua(p, alt) {
    const g = el("g", {}, p);
    const h = alt || 640;
    el("rect", { x: -24, y: -h, width: 48, height: h, rx: 8, fill: "#ffe3a0" }, g);
    el("rect", { x: -24, y: -h, width: 14, height: h, fill: "#fff7d6" }, g);
    for (let y = 40; y < h; y += 40) el("rect", { x: y % 160 ? 4 : -8, y: -y, width: y % 160 ? 20 : 32, height: 5, fill: "#7a3a12" }, g);
    return g;
  }
  function moldura(p, w, h, cor) {
    const g = el("g", {}, p);
    el("rect", { x: -w / 2 - 16, y: -h / 2 - 16, width: w + 32, height: h + 32, rx: 18, fill: cor || "#ffc98a" }, g);
    return g;
  }
  function cama(p) {
    const g = el("g", {}, p);
    el("rect", { x: -400, y: -190, width: 60, height: 240, rx: 20, fill: "#631c07" }, g);
    el("rect", { x: 340, y: -120, width: 60, height: 170, rx: 20, fill: "#631c07" }, g);
    el("rect", { x: -380, y: -60, width: 760, height: 90, rx: 24, fill: "#8a510c" }, g);
    el("rect", { x: -350, y: -110, width: 700, height: 70, rx: 30, fill: "#fff7e0" }, g);
    el("rect", { x: -340, y: -150, width: 190, height: 64, rx: 30, fill: "#fff0c0" }, g);
    return g;
  }
  function cobertor(p) {
    const g = el("g", {}, p);
    el("path", { d: "M -210 -120 C -150 -146, 300 -150, 346 -116 C 366 -76, 360 -20, 348 -6 L -214 -6 C -226 -40, -226 -90, -210 -120 Z", fill: "#1c1a73" }, g);
    el("path", { d: "M -212 -40 C -60 -66, 200 -66, 356 -40 L 348 -6 L -214 -6 Z", fill: "#120a58" }, g);
    [-120, -20, 80, 180, 280].forEach((x) => el("circle", { cx: x, cy: -92, r: 12, fill: "#3a2fe0" }, g));
    return g;
  }
  function telefoneMonstro(p, svg, id) {
    /* celular que toca como bicho: corpo de fone com boca */
    const g = fone(p, { w: 180, h: 300, casca: "#0a2a4a", rim: "#4fd8c8", tela: "#04354d" });
    el("circle", { cx: -36, cy: -40, r: 20, fill: "#00042a" }, g);
    el("circle", { cx: 36, cy: -40, r: 20, fill: "#00042a" }, g);
    el("circle", { cx: -36, cy: -40, r: 9, fill: "#4fd8c8" }, g);
    el("circle", { cx: 36, cy: -40, r: 9, fill: "#4fd8c8" }, g);
    el("path", { d: "M -50 30 Q 0 80 50 30 Z", fill: "#00042a" }, g);
    return g;
  }
  return { palavra, balao, caneca, fone, prancheta, visto, xis, carimbo, relogio, calendario, caixa, balanca, espelho, porta, ampulheta, livro, sofa, trofeu, urna, escudo, montanha, lapis, papel, monstro, megafone, chave, cabana, tijolo, janela, pista, cartao, coracao, moedaProva, telefoneMonstro, poca, oculos, envelope, mesa, regua, moldura, cama, cobertor };
})();
