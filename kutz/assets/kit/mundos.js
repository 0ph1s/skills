/* Mundos prontos, um por paleta de references/estilo.md. Recebem a cena de Cena.criar (c) e devolvem {chao, far, mid, near}.
   op: {chao, janela, lua, sol, holo, folha, alto, seed}. A moldura desfocada vai em c.fore. Global Mundos.
   Para um mundo novo, copie um deles e troque paleta e objetos; ceu, camadas, piso e moldura são as peças comuns. */
window.Mundos = (function () {
  const { el, rng, lin, rad, bush, ticks, stars, leaf, pill, blade, coral, scallops, star4 } = Art;

  function ceu(c, stops, h, x2) {
    el("rect", { x: -300, y: -300, width: 2520, height: 1680, fill: lin(c.bg, c.id + "-ceu", 0, 0, x2 || 0, h || 900, stops) }, c.bg);
  }
  function camadas(c) {
    return { far: c.camada(c.bg, 0.25), mid: c.camada(c.bg, 0.55), near: c.camada(c.bg, 1) };
  }
  function piso(c, parent, y, stops, rim, tick, seed, n) {
    const d = `M -300 ${y + 8} C 300 ${y - 16}, 1500 ${y - 16}, 2220 ${y + 8} L 2220 1400 L -300 1400 Z`;
    el("path", { d, fill: rim, transform: "translate(0,-8)" }, parent);
    el("path", { d, fill: lin(c.bg, c.id + "-pi", 0, y - 16, 0, 1090, stops) }, parent);
    ticks(parent, n || 90, [0, y + 16, 1920, 1074], { color: tick, len: 14, width: 5, opacity: 0.7, angle: -6 }, seed || 21);
    const R = rng((seed || 21) + 3);
    for (let i = 0; i < 14; i++) {
      const x = R() * 1920;
      const yy = y + 30 + R() * 190;
      const r = 5 + R() * 10;
      el("ellipse", { cx: x, cy: yy + 3, rx: r * 1.2, ry: r * 0.6, fill: stops[stops.length - 1][1] }, parent);
      el("ellipse", { cx: x, cy: yy, rx: r, ry: r * 0.6, fill: tick }, parent);
    }
  }
  function moldura(c, a, b, veia, op) {
    op = op || {};
    const f = c.fore;
    bush(f, -220, 300, 1120, 140, a, 41 + (op.seed || 0));
    bush(f, 1640, 2150, 1120, 150, b, 43 + (op.seed || 0));
    if (op.folha !== false) {
      leaf(f, -24, 1080, 480, 104, -56, a, veia);
      leaf(f, 1950, 1040, 500, 116, -128, b, veia);
      if (op.alto === true) leaf(f, -40, 90, 380, 80, 22, b, veia);
    }
  }
  /* ---- abertura: noite violeta, morro e capim ---- */
  function noite(c, op) {
    const y = op.chao || 850;
    ceu(c, [[0, "#090434"], [0.4, "#170e4f"], [0.72, "#3e1a91"], [1, "#8a3fc0"]], 860);
    const L = camadas(c);
    stars(L.far, 130, [0, 0, 1920, 600], ["#734fa3", "#39d6ff", "#bb94ce", "#2be0c0"], 3);
    const lua = el("g", { transform: `translate(${op.lua || 1560} 190)` }, L.far);
    el("circle", { r: 150, fill: "#3e1a91", opacity: 0.5 }, lua);
    el("circle", { r: 110, fill: "#5c3ab8", opacity: 0.7 }, lua);
    el("circle", { r: 78, fill: "#e8d8ff" }, lua);
    el("circle", { cx: 26, cy: -14, r: 66, fill: "#2c1579" }, lua);
    bush(L.far, -60, 1980, 720, 120, "#2c1579", 5);
    [[160, 760, 640, 80, 44], [420, 770, 460, -50, 28], [1720, 760, 700, -90, 52], [1320, 770, 420, 50, 26]].forEach((b) => blade(L.far, b[0], b[1], b[2], b[3], b[4], "#3a15a5", "#7a55e8", "#5a2fd0"));
    bush(L.mid, -60, 760, 800, 80, "#451687", 9);
    bush(L.mid, 1180, 1980, 800, 84, "#451687", 13);
    bush(L.mid, -60, 420, 830, 60, "#5c1a91", 15);
    bush(L.mid, 1480, 1980, 830, 62, "#5c1a91", 17);
    piso(c, L.near, y, [[0, "#3e1a91"], [0.45, "#1d0a54"], [1, "#0b0238"]], "#c9a8ff", "#6a3ac0", 21);
    moldura(c, "#07022c", "#050122", "#1a0a78", op);
    return Object.assign(L, { chao: y });
  }

  /* ---- ciano limpo: nuvens e chão de vidro ---- */
  function ciano(c, op) {
    const y = op.chao || 880;
    ceu(c, [[0, "#50ebee"], [0.5, "#33d5f5"], [1, "#10b5fd"]], 1000);
    const L = camadas(c);
    [[260, 240, 1], [1560, 180, 1.3], [980, 110, 0.7], [1760, 560, 0.8], [120, 600, 0.9]].forEach((n, i) => {
      const g = el("g", { transform: `translate(${n[0]} ${n[1]}) scale(${n[2]})`, opacity: 0.95 }, L.far);
      scallops(g, [[-120, 30, 56], [-50, 0, 84], [40, -14, 96], [120, 22, 62]], "#b8fbff");
      scallops(g, [[-90, 46, 44], [0, 42, 62], [90, 44, 46]], "#85f0fa");
    });
    ticks(L.far, 40, [0, 0, 1920, 800], { color: "#d8fdff", len: 26, width: 6, angle: -12, opacity: 0.6 }, 4);
    bush(L.mid, -60, 1980, y - 16, 70, "#1f9fd8", 9);
    bush(L.mid, -60, 620, y + 2, 54, "#1f7fb8", 13);
    bush(L.mid, 1300, 1980, y + 2, 54, "#1f7fb8", 15);
    piso(c, L.near, y, [[0, "#1f5c7b"], [0.5, "#0f3a68"], [1, "#0a1f54"]], "#c8fbff", "#33a8d8", 23);
    moldura(c, "#0a2a5e", "#071f4a", "#1f7fb8", Object.assign({ alto: false }, op));
    return Object.assign(L, { chao: y });
  }

  /* ---- dentro da cabeça: azul para lilás, dendritos, janelas dos olhos ---- */
  function cabeca(c, op) {
    const y = op.chao || 900;
    ceu(c, [[0, "#4057c9"], [0.36, "#605cd1"], [0.68, "#8362da"], [1, "#ab73e2"]], 1000, 500);
    const L = camadas(c);
    [[240, 1000, 200, -80, 11], [560, 960, 170, -100, 12], [1000, 1000, 210, -86, 13], [1420, 980, 180, -96, 14], [1760, 1000, 200, -80, 15]].forEach((q) => coral(L.far, q[0], q[1], q[2], q[3], 5, "#4e49c0", q[4], "#d8c8ff"));
    stars(L.far, 60, [0, 0, 1920, 760], ["#d8c8ff", "#8ff6ff", "#ffffff"], 12);
    ticks(L.far, 40, [0, 0, 1920, 800], { color: "#d8c8ff", len: 22, width: 6, angle: 30, opacity: 0.5 }, 4);
    /* teto escuro de dobras */
    bush(L.mid, -60, 1980, -60, 110, "#0e074d", 9, 60);
    scallops(L.mid, [[-20, -30, 130], [230, -46, 150], [520, -40, 120], [820, -50, 150], [1120, -40, 130], [1420, -50, 150], [1700, -36, 130], [1930, -30, 140]], "#0e074d");
    scallops(L.mid, [[110, -70, 120], [380, -80, 120], [680, -84, 130], [980, -84, 120], [1280, -80, 130], [1560, -80, 120], [1820, -70, 120]], "#7a1250");
    bush(L.mid, -60, 1980, y - 8, 86, "#3a2fa8", 5);
    bush(L.mid, -60, 700, y + 16, 66, "#2a1f96", 13);
    bush(L.mid, 1240, 1980, y + 16, 66, "#2a1f96", 15);
    piso(c, L.near, y, [[0, "#7a1250"], [0.4, "#4a0f6e"], [1, "#160d66"]], "#ff9ad6", "#a32ab0", 21);
    moldura(c, "#0e074d", "#0a0540", "#2c1fa0", Object.assign({ alto: false, folha: false }, op));
    return Object.assign(L, { chao: y });
  }

  /* ---- escritório: pétala magenta, janela com a cidade ---- */
  function escritorio(c, op) {
    const y = op.chao || 860;
    ceu(c, [[0, "#ad2088"], [0.6, "#c2298f"], [1, "#e860b8"]], 900);
    const L = camadas(c);
    const R = rng(8);
    for (let l = 0; l < 11; l++) if (R() < 0.8) pill(L.far, 80 + R() * 1760, 40 + l * 70, 90 + R() * 200, 12, 0, "#d044a8", 0.5);
    ticks(L.far, 40, [0, 0, 1920, 820], { color: "#7a0f8c", len: 11, width: 4, opacity: 0.4, angle: 0 }, 4);
    /* janela grande */
    const J = el("g", {}, L.mid);
    const jx = op.janela == null ? 1040 : op.janela;
    el("rect", { x: jx - 14, y: 106, width: 768, height: 468, rx: 24, fill: "#ffd3f1" }, J);
    el("rect", { x: jx, y: 120, width: 740, height: 440, rx: 14, fill: lin(c.bg, c.id + "-jc", 0, 120, 0, 560, [[0, "#090434"], [0.7, "#3e1a91"], [1, "#a32ab0"]]) }, J);
    stars(J, 26, [jx + 20, 130, jx + 720, 340], ["#bb94ce", "#39d6ff", "#ffffff"], 13);
    const RC = rng(5);
    for (let i = 0; i < 9; i++) {
      const bx = jx + 6 + i * 82;
      const h = 90 + RC() * 170;
      el("rect", { x: bx, y: 560 - h, width: 76, height: h, rx: 6, fill: "#281869" }, J);
      for (let w = 0; w < 10; w++) if (RC() < 0.42) el("rect", { x: bx + 8 + (w % 3) * 22, y: 560 - h + 12 + Math.floor(w / 3) * 28, width: 12, height: 16, rx: 2, fill: "#ff9ad6" }, J);
    }
    el("rect", { x: jx + 362, y: 120, width: 14, height: 440, fill: "#ffd3f1" }, J);
    el("rect", { x: jx - 22, y: 566, width: 784, height: 24, rx: 10, fill: "#7a0f8c" }, J);
    /* lâmpadas */
    [420, 900].forEach((x) => {
      el("rect", { x: x - 3, y: -20, width: 6, height: 150, fill: "#3a0458" }, L.mid);
      el("path", { d: `M ${x - 60} 180 C ${x - 50} 130, ${x + 50} 130, ${x + 60} 180 Z`, fill: "#3a0458" }, L.mid);
      el("ellipse", { cx: x, cy: 180, rx: 42, ry: 10, fill: "#ffe3f4" }, L.mid);
    });
    /* armário baixo */
    el("rect", { x: -40, y: y - 170, width: 620, height: 190, rx: 14, fill: "#ff8ad0", transform: "translate(4,-5)" }, L.mid);
    el("rect", { x: -40, y: y - 170, width: 620, height: 190, rx: 14, fill: "#7a0f8c" }, L.mid);
    [60, 220, 380, 520].forEach((x) => {
      el("rect", { x: x - 60, y: y - 150, width: 130, height: 140, rx: 10, fill: "#5a0a7c" }, L.mid);
      pill(L.mid, x, y - 90, 30, 7, 0, "#ff9ad6", 0.8);
    });
    bush(L.mid, 1500, 1980, y + 4, 60, "#5a0a7c", 15);
    piso(c, L.near, y, [[0, "#7a0f8c"], [0.45, "#3a0458"], [1, "#1c0238"]], "#ff8ad0", "#a32ab0", 21);
    moldura(c, "#2a0340", "#1c0230", "#7a0f8c", Object.assign({ alto: false }, op));
    return Object.assign(L, { chao: y });
  }

  /* ---- teatro: caverna quente, cortina, palco, plateia na moldura ---- */
  function teatro(c, op) {
    const y = op.chao || 840;
    ceu(c, [[0, "#2a042f"], [0.55, "#470724"], [1, "#911f4e"]], 900);
    const L = camadas(c);
    /* fundo de palco em tábuas */
    for (let i = 0; i < 22; i++) el("rect", { x: -120 + i * 100, y: -40, width: 92, height: y + 60, rx: 8, fill: i % 2 ? "#470724" : "#5a0a30", opacity: 0.8 }, L.far);
    ticks(L.far, 60, [0, 40, 1920, y - 40], { color: "#2a042f", len: 18, width: 5, opacity: 0.8, angle: 88 }, 4);
    /* refletores */
    const luz = [[520, "#e89453"], [1400, "#7818d5"], [960, "#ffb03a"]];
    luz.forEach((q) => {
      const g = el("g", { style: "mix-blend-mode:screen" }, L.mid);
      el("path", { d: `M ${q[0] - 34} -20 L ${q[0] + 34} -20 L ${q[0] + 360} ${y + 20} L ${q[0] - 360} ${y + 20} Z`, fill: q[1], opacity: 0.3 }, g);
      el("path", { d: `M ${q[0] - 16} -20 L ${q[0] + 16} -20 L ${q[0] + 170} ${y + 20} L ${q[0] - 170} ${y + 20} Z`, fill: q[1], opacity: 0.3 }, g);
    });
    /* cortinas */
    function cortina(x0, x1, seed) {
      const R = rng(seed);
      const g = el("g", {}, L.mid);
      const n = 7;
      const w = (x1 - x0) / n;
      for (let i = 0; i < n; i++) {
        const x = x0 + i * w;
        const cor = i % 2 ? "#a31a4e" : "#7a0f3e";
        const onda = 8 + R() * 18;
        el("path", { d: `M ${x} -40 C ${x + onda} 300, ${x - onda} 600, ${x} ${y + 10} L ${x + w + 4} ${y + 10} C ${x + w - onda} 600, ${x + w + onda} 300, ${x + w + 4} -40 Z`, fill: cor }, g);
        el("path", { d: `M ${x + w * 0.5} -40 C ${x + w * 0.5 + onda} 300, ${x + w * 0.5 - onda} 600, ${x + w * 0.5} ${y}`, stroke: "#e8453c", "stroke-width": 5, fill: "none", opacity: 0.55 }, g);
      }
      return g;
    }
    cortina(-60, 300, 3);
    cortina(1620, 1980, 5);
    /* bambinela */
    const bm = el("g", {}, L.mid);
    for (let i = 0; i < 12; i++) el("path", { d: `M ${-80 + i * 180} -30 L ${100 + i * 180} -30 C ${100 + i * 180} 70, ${-80 + i * 180} 70, ${-80 + i * 180} -30 Z`, fill: i % 2 ? "#911f4e" : "#7a0f3e" }, bm);
    for (let i = 0; i < 12; i++) el("path", { d: `M ${-70 + i * 180} 50 C ${-30 + i * 180} 62, ${50 + i * 180} 62, ${90 + i * 180} 50`, stroke: "#e89453", "stroke-width": 6, fill: "none" }, bm);
    /* palco */
    piso(c, L.near, y, [[0, "#a64d38"], [0.3, "#631c2f"], [1, "#2a042f"]], "#ffc98a", "#7a2d13", 21, 40);
    for (let i = 0; i < 10; i++) el("path", { d: `M ${i * 220 - 120} ${y + 4} L ${(i - 4.5) * 460 + 960} 1100`, stroke: "#470724", "stroke-width": 5, opacity: 0.7 }, L.near);
    if (!op.semPlateia) {
      const f = c.fore;
      const RC = rng(9);
      for (let i = 0; i < 15; i++) {
        const x = -60 + i * 140 + RC() * 30;
        const r = 62 + RC() * 22;
        el("circle", { cx: x, cy: 1042 + RC() * 20, r, fill: i % 2 ? "#1c0326" : "#14021e" }, f);
        el("rect", { x: x - r - 10, y: 1056, width: 2 * r + 20, height: 140, rx: 40, fill: i % 2 ? "#1c0326" : "#14021e" }, f);
      }
    }
    return Object.assign(L, { chao: y });
  }

  /* ---- aldeia: selva dourada ---- */
  function aldeia(c, op) {
    const y = op.chao || 860;
    ceu(c, [[0, "#fee6a1"], [0.4, "#edc32e"], [0.8, "#e8861f"], [1, "#a64d38"]], 900);
    const L = camadas(c);
    const sol = el("g", { transform: "translate(1420 220)" }, L.far);
    el("circle", { r: 210, fill: "#fff3c0", opacity: 0.5 }, sol);
    el("circle", { r: 140, fill: "#fff3c0" }, sol);
    bush(L.far, -60, 1980, 640, 120, "#729b43", 5);
    bush(L.far, -60, 1980, 700, 96, "#256b45", 7);
    [[120, 760, 700, 70, 44], [1800, 760, 640, -60, 40]].forEach((b) => blade(L.far, b[0], b[1], b[2], b[3], b[4], "#01403a", "#edc32e", "#256b45"));
    bush(L.mid, -60, 1980, y - 40, 76, "#1c5a3a", 9);
    bush(L.mid, -60, 460, y - 10, 60, "#01403a", 13);
    bush(L.mid, 1500, 1980, y - 10, 60, "#01403a", 15);
    piso(c, L.near, y, [[0, "#a64d38"], [0.45, "#5a2a1e"], [1, "#01062e"]], "#fee6a1", "#e8861f", 21);
    moldura(c, "#01221e", "#011a18", "#256b45", op);
    return Object.assign(L, { chao: y });
  }

  /* ---- sala: pântano ácido, sofá e tapete ---- */
  function sala(c, op) {
    const y = op.chao || 850;
    ceu(c, [[0, "#f7ed31"], [0.5, "#c9d81c"], [1, "#96c109"]], 900);
    const L = camadas(c);
    const R = rng(6);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2 === 0) el("circle", { cx: 40 + i * 124, cy: 40 + j * 96, r: 9, fill: "#96c109", opacity: 0.6 }, L.far);
    /* janela */
    const jx = op.janela == null ? 240 : op.janela;
    el("rect", { x: jx - 14, y: 96, width: 448, height: 460, rx: 22, fill: "#7a2d13" }, L.mid);
    el("rect", { x: jx, y: 110, width: 420, height: 432, rx: 12, fill: lin(c.bg, c.id + "-jw", 0, 110, 0, 540, [[0, "#1a0547"], [1, "#0c7666"]]) }, L.mid);
    stars(L.mid, 18, [jx + 12, 120, jx + 408, 320], ["#f7ed31", "#96c109", "#ffffff"], 9);
    el("rect", { x: jx + 203, y: 110, width: 14, height: 432, fill: "#7a2d13" }, L.mid);
    el("rect", { x: jx, y: 320, width: 420, height: 14, fill: "#7a2d13" }, L.mid);
    scallops(L.mid, [[jx + 44, 520, 36], [jx + 110, 512, 44], [jx + 190, 520, 36], [jx + 270, 512, 44], [jx + 350, 516, 40]], "#0c7666");
    el("rect", { x: jx + 8, y: 516, width: 404, height: 26, fill: "#0c7666" }, L.mid);
    /* cortinas de janela */
    el("path", { d: `M ${jx - 40} 80 C ${jx + 40} 240, ${jx + 10} 400, ${jx - 40} 560 Z`, fill: "#392999" }, L.mid);
    el("path", { d: `M ${jx + 460} 80 C ${jx + 380} 240, ${jx + 410} 400, ${jx + 460} 560 Z`, fill: "#392999" }, L.mid);
    bush(L.mid, 1560, 1980, y + 6, 70, "#0c7666", 15);
    bush(L.mid, 1700, 1980, y + 6, 56, "#1a0547", 13);
    piso(c, L.near, y, [[0, "#a64d13"], [0.42, "#7a2d13"], [1, "#1a0547"]], "#f7ed31", "#c9631c", 21, 60);
    /* tapete */
    const tp = el("g", {}, L.near);
    el("ellipse", { cx: 960, cy: y + 86, rx: 560, ry: 84, fill: "#392999" }, tp);
    el("ellipse", { cx: 960, cy: y + 86, rx: 490, ry: 66, fill: "#1a0547" }, tp);
    el("ellipse", { cx: 960, cy: y + 86, rx: 420, ry: 50, fill: "#392999" }, tp);
    moldura(c, "#1a0547", "#120330", "#392999", Object.assign({ alto: false }, op));
    return Object.assign(L, { chao: y });
  }

  /* ---- penumbra: dentro de si, azul profundo, olhos ao longe ---- */
  function penumbra(c, op) {
    const y = op.chao || 860;
    ceu(c, [[0, "#000220"], [0.45, "#0f062d"], [0.8, "#170936"], [1, "#362093"]], 900);
    const L = camadas(c);
    stars(L.far, 50, [0, 0, 1920, 720], ["#362093", "#4fa8ff", "#6a4ad0"], 3);
    const R = rng(4);
    for (let i = 0; i < 9; i++) {
      const x = 70 + R() * 1780;
      const yy = 110 + R() * 420;
      const s = 0.5 + R() * 0.7;
      [[-16, 0], [16, 0]].forEach((o) => {
        el("circle", { cx: x + o[0] * s, cy: yy, r: 10 * s, fill: "#000220" }, L.far);
        el("circle", { cx: x + o[0] * s, cy: yy, r: 6 * s, fill: "#4fa8ff" }, L.far);
        el("circle", { cx: x + o[0] * s, cy: yy, r: 2.6 * s, fill: "#ffffff" }, L.far);
      });
    }
    bush(L.far, -60, 1980, 760, 110, "#170936", 5);
    bush(L.mid, -60, 800, 810, 76, "#1f1468", 9);
    bush(L.mid, 1120, 1980, 810, 80, "#1f1468", 13);
    piso(c, L.near, y, [[0, "#362093"], [0.4, "#170936"], [1, "#000220"]], "#4fa8ff", "#362093", 21, 60);
    moldura(c, "#000118", "#000114", "#170936", Object.assign({ alto: false }, op));
    return Object.assign(L, { chao: y });
  }

  /* ---- quarto ao amanhecer: sol e ferrugem ---- */
  function quarto(c, op) {
    const y = op.chao || 850;
    ceu(c, [[0, "#fcd41c"], [0.55, "#f09a12"], [1, "#a8430c"]], 900);
    const L = camadas(c);
    ticks(L.far, 50, [0, 0, 1920, 820], { color: "#8a510c", len: 16, width: 5, opacity: 0.35, angle: 0 }, 4);
    /* janela enorme com o sol */
    const jx = op.janela == null ? 1120 : op.janela;
    el("rect", { x: jx - 18, y: 62, width: 676, height: 540, rx: 30, fill: "#631c07" }, L.mid);
    el("rect", { x: jx, y: 80, width: 640, height: 504, rx: 18, fill: lin(c.bg, c.id + "-jq", 0, 80, 0, 584, [[0, "#fff7b0"], [0.6, "#fae969"], [1, "#fcd41c"]]) }, L.mid);
    const sol = el("g", { transform: `translate(${jx + 320} 400)` }, L.mid);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * 6.283;
      el("path", { d: `M 0 0 L ${Math.cos(a - 0.08) * 420} ${Math.sin(a - 0.08) * 420} L ${Math.cos(a + 0.08) * 420} ${Math.sin(a + 0.08) * 420} Z`, fill: "#fffbd0", opacity: 0.6 }, sol);
    }
    el("circle", { r: 104, fill: "#ffb01f" }, sol);
    el("circle", { r: 74, fill: "#fffbd0" }, sol);
    scallops(L.mid, [[jx + 60, 556, 44], [jx + 160, 546, 56], [jx + 280, 556, 44], [jx + 400, 546, 56], [jx + 520, 552, 50], [jx + 590, 560, 36]], "#8a510c");
    el("rect", { x: jx + 8, y: 552, width: 624, height: 32, fill: "#8a510c" }, L.mid);
    el("rect", { x: jx + 312, y: 80, width: 16, height: 504, fill: "#631c07" }, L.mid);
    el("rect", { x: jx - 26, y: 592, width: 692, height: 26, rx: 12, fill: "#8a510c" }, L.mid);
    /* quadros */
    [[210, 220, -3], [480, 180, 4]].forEach((q, i) => {
      const g = el("g", { transform: `translate(${q[0]} ${q[1]}) rotate(${q[2]})` }, L.mid);
      el("rect", { x: -82, y: -62, width: 164, height: 124, rx: 8, fill: "#631c07" }, g);
      el("rect", { x: -70, y: -50, width: 140, height: 100, rx: 4, fill: i ? "#071e1c" : "#fae969" }, g);
      scallops(g, [[-44, 40, 26], [0, 30, 32], [42, 40, 24]], i ? "#1c1a73" : "#8a510c");
    });
    piso(c, L.near, y, [[0, "#8a510c"], [0.42, "#631c07"], [1, "#071e1c"]], "#fae969", "#a8430c", 21, 60);
    moldura(c, "#071e1c", "#051615", "#1c4a3a", Object.assign({ alto: false }, op));
    return Object.assign(L, { chao: y });
  }

  /* ---- selva sombria ---- */
  function sombria(c, op) {
    const y = op.chao || 860;
    ceu(c, [[0, "#00042a"], [0.45, "#181d3d"], [0.8, "#04354d"], [1, "#296f5c"]], 900);
    const L = camadas(c);
    stars(L.far, 60, [0, 0, 1920, 520], ["#296f5c", "#5827a6", "#4fd8c8"], 3);
    [[110, 800, 780, 60, 50], [380, 800, 560, -60, 34], [720, 800, 460, 60, 28], [1240, 800, 520, -60, 32], [1560, 800, 700, 70, 44], [1830, 800, 820, -80, 56]].forEach((b) => blade(L.far, b[0], b[1], b[2], b[3], b[4], "#0a2a4a", "#4fd8c8", "#04354d"));
    bush(L.far, -60, 1980, 720, 110, "#0a2a4a", 5);
    bush(L.mid, -60, 780, 800, 84, "#04354d", 9);
    bush(L.mid, 1160, 1980, 800, 84, "#04354d", 13);
    bush(L.mid, -60, 420, 830, 62, "#5827a6", 15);
    bush(L.mid, 1500, 1980, 830, 62, "#5827a6", 17);
    piso(c, L.near, y, [[0, "#296f5c"], [0.4, "#04354d"], [1, "#00042a"]], "#7df0d0", "#1f7f70", 21);
    moldura(c, "#00121e", "#000e18", "#0a2a4a", op);
    return Object.assign(L, { chao: y });
  }

  /* ---- violeta profundo: holofote e celular gigante ---- */
  function profundo(c, op) {
    const y = op.chao || 860;
    ceu(c, [[0, "#090125"], [0.4, "#0f0337"], [0.75, "#2f1274"], [1, "#2c1aa6"]], 900);
    const L = camadas(c);
    stars(L.far, 90, [0, 0, 1920, 640], ["#673acb", "#31a0cc", "#e7b17b", "#ffffff"], 3);
    const R = rng(5);
    for (let i = 0; i < 34; i++) {
      const x = R() * 1920;
      const yy = R() * 680;
      const s = 0.5 + R() * 0.9;
      const g = el("g", { transform: `translate(${x} ${yy}) scale(${s})`, opacity: 0.55 }, L.far);
      el("rect", { x: -36, y: -24, width: 72, height: 48, rx: 10, fill: i % 3 ? "#2f1274" : "#31a0cc" }, g);
      el("circle", { cx: -16, cy: -4, r: 9, fill: "#e7b17b" }, g);
      pill(g, 12, -4, 26, 5, 0, "#673acb", 1);
    }
    bush(L.far, -60, 1980, 740, 110, "#170854", 5);
    bush(L.mid, -60, 760, 810, 80, "#2c1aa6", 9);
    bush(L.mid, 1180, 1980, 810, 80, "#2c1aa6", 13);
    piso(c, L.near, y, [[0, "#673acb"], [0.4, "#2f1274"], [1, "#090125"]], "#31a0cc", "#673acb", 21);
    if (!op.semHolofote) {
      const g = el("g", { style: "mix-blend-mode:screen" }, L.mid);
      el("path", { d: `M ${(op.holo || 960) - 44} -40 L ${(op.holo || 960) + 44} -40 L ${(op.holo || 960) + 420} ${y + 80} L ${(op.holo || 960) - 420} ${y + 80} Z`, fill: "#31a0cc", opacity: 0.3 }, g);
      el("path", { d: `M ${(op.holo || 960) - 20} -40 L ${(op.holo || 960) + 20} -40 L ${(op.holo || 960) + 220} ${y + 80} L ${(op.holo || 960) - 220} ${y + 80} Z`, fill: "#e7b17b", opacity: 0.3 }, g);
    }
    moldura(c, "#050118", "#040112", "#2f1274", Object.assign({ alto: false }, op));
    return Object.assign(L, { chao: y });
  }

  /* ---- amanhecer no vale: a virada ---- */
  function vale(c, op) {
    const y = op.chao || 860;
    ceu(c, [[0, "#7fd4ff"], [0.32, "#fee6a1"], [0.62, "#ffc83a"], [1, "#ff9a12"]], 880);
    const L = camadas(c);
    const sol = el("g", { transform: `translate(${op.sol || 960} 620)` }, L.far);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283;
      el("path", { d: `M 0 0 L ${Math.cos(a - 0.07) * 1500} ${Math.sin(a - 0.07) * 1500} L ${Math.cos(a + 0.07) * 1500} ${Math.sin(a + 0.07) * 1500} Z`, fill: "#fff7b0", opacity: 0.32 }, sol);
    }
    el("circle", { r: 240, fill: "#fff3c0", opacity: 0.55 }, sol);
    el("circle", { r: 150, fill: "#ffffff" }, sol);
    [[300, 150, 1.1], [1500, 120, 1.3], [820, 80, 0.8]].forEach((n) => {
      const g = el("g", { transform: `translate(${n[0]} ${n[1]}) scale(${n[2]})`, opacity: 0.55 }, L.far);
      scallops(g, [[-90, 20, 46], [-30, 0, 66], [40, -8, 72], [100, 16, 50]], "#fff7e0");
    });
    bush(L.far, -60, 1980, 700, 110, "#729b43", 5);
    bush(L.mid, -60, 1980, y - 60, 90, "#3f9a4f", 9);
    bush(L.mid, -60, 640, y - 16, 70, "#256b45", 13);
    bush(L.mid, 1280, 1980, y - 16, 70, "#256b45", 15);
    piso(c, L.near, y, [[0, "#729b43"], [0.35, "#256b45"], [1, "#01403a"]], "#fff3c0", "#edc32e", 21);
    moldura(c, "#01302c", "#012420", "#256b45", op);
    return Object.assign(L, { chao: y });
  }

  return { noite, ciano, cabeca, escritorio, teatro, aldeia, sala, penumbra, quarto, sombria, profundo, vale, ceu, camadas, piso, moldura };
})();
