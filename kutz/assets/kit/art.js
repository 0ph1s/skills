/* Kit kutz: formas planas em camadas, brilho em anéis, peças de personagem e o rig de formiga.
   Tudo é função do tempo e de um PRNG com semente, para cada frame renderizar igual. */
(function () {
  const NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const defsOf = (svg) => svg.querySelector("defs") || el("defs", {}, svg);
  function lin(svg, id, x1, y1, x2, y2, stops, user) {
    const g = el("linearGradient", { id, x1, y1, x2, y2 }, defsOf(svg));
    if (user !== false) g.setAttribute("gradientUnits", "userSpaceOnUse");
    stops.forEach((s) => el("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] == null ? 1 : s[2] }, g));
    return `url(#${id})`;
  }
  function rad(svg, id, cx, cy, r, stops) {
    const g = el("radialGradient", { id, cx, cy, r, gradientUnits: "userSpaceOnUse" }, defsOf(svg));
    stops.forEach((s) => el("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] == null ? 1 : s[2] }, g));
    return `url(#${id})`;
  }

  /* Pista de animação: [[t, valor, ease da chegada], ...]. Função pura do tempo. */
  function lane(keys) {
    const k = keys.map((q) => [q[0], q[1], gsap.parseEase(q[2] || "power2.inOut")]);
    return function (t) {
      if (t <= k[0][0]) return k[0][1];
      for (let i = 1; i < k.length; i++) {
        if (t < k[i][0]) {
          const p = (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]);
          return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * k[i][2](p);
        }
      }
      return k[k.length - 1][1];
    };
  }

  /* ---- vocabulário de formas ---- */
  function scallops(parent, list, fill) {
    const g = el("g", { fill }, parent);
    list.forEach((c) => el("circle", { cx: c[0], cy: c[1], r: c[2] }, g));
    return g;
  }
  /* Arbusto: fileira de bolhas com uma base cheia, em tom único. */
  function bush(parent, x0, x1, y, r, fill, seed, floor) {
    const R = rng(seed);
    const g = el("g", { fill }, parent);
    let x = x0;
    while (x < x1) {
      const rr = r * (0.65 + R() * 0.6);
      el("circle", { cx: x, cy: y - rr * (0.25 + R() * 0.45), r: rr }, g);
      x += rr * (0.9 + R() * 0.5);
    }
    /* base cheia com pontas redondas: nunca aparece canto reto de retângulo */
    const base = floor == null ? 900 : floor;
    el("rect", { x: x0, y: y - r * 0.2, width: x - x0, height: base }, g);
    /* as pontas redondas só cabem em base alta; dentro de janela ou quadro elas vazariam pela moldura */
    if (base > r * 2.2) {
      el("circle", { cx: x0, cy: y + r * 0.9, r: r * 1.3 }, g);
      el("circle", { cx: x, cy: y + r * 0.9, r: r * 1.3 }, g);
    }
    return g;
  }
  /* Marcas curtas e arredondadas: o "ruído" de detalhe que cobre as superfícies. */
  function ticks(parent, n, box, opts, seed) {
    const R = rng(seed);
    const g = el("g", { stroke: opts.color, "stroke-linecap": "round", fill: "none", opacity: opts.opacity == null ? 1 : opts.opacity }, parent);
    for (let i = 0; i < n; i++) {
      const x = box[0] + R() * (box[2] - box[0]);
      const y = box[1] + R() * (box[3] - box[1]);
      const a = ((opts.angle == null ? R() * 360 : opts.angle + (R() - 0.5) * 24) * Math.PI) / 180;
      const l = opts.len * (0.5 + R());
      el("line", { x1: x, y1: y, x2: x + Math.cos(a) * l, y2: y + Math.sin(a) * l, "stroke-width": opts.width * (0.7 + R() * 0.6) }, g);
    }
    return g;
  }
  /* Haste de capim com faixa de luz e riscos internos, como os troncos das referências. */
  function blade(parent, x, y, h, lean, w, fill, rim, inner) {
    const g = el("g", {}, parent);
    const p = `M ${x - w} ${y} C ${x - w * 0.8} ${y - h * 0.45}, ${x + lean * 0.45 - w * 0.6} ${y - h * 0.75}, ${x + lean} ${y - h}
      C ${x + lean * 0.55 + w * 0.7} ${y - h * 0.72}, ${x + w * 0.9} ${y - h * 0.4}, ${x + w} ${y} Z`;
    if (rim) el("path", { d: p, fill: rim, transform: "translate(5,-2)" }, g);
    el("path", { d: p, fill }, g);
    if (inner) {
      for (let i = 0; i < 4; i++) {
        const q = 0.14 + i * 0.17;
        const xx = x + lean * q * q * 1.4 + (i % 2 ? -w * 0.28 : w * 0.28);
        const yy = y - h * q;
        el("line", { x1: xx, y1: yy, x2: xx + lean * 0.05, y2: yy - h * 0.08, stroke: inner, "stroke-width": w * 0.13, "stroke-linecap": "round" }, g);
      }
    }
    return g;
  }
  /* Brilho das referências: núcleo branco, anéis chapados e um halo macio por cima. */
  function glow(parent, svg, id, x, y, r, c) {
    const g = el("g", { transform: `translate(${x} ${y})` }, parent);
    const bloom = rad(svg, id + "-b", 0, 0, r * 2.4, [[0, c.bloom, 0.75], [0.35, c.bloom, 0.28], [1, c.bloom, 0]]);
    const b = el("circle", { r: r * 2.4, fill: bloom, style: "mix-blend-mode:screen" }, g);
    const rings = [];
    (c.rings || []).forEach((ri) => rings.push(el("circle", { r: r * ri[0], fill: ri[1], opacity: ri[2], style: "mix-blend-mode:screen" }, g)));
    const core = el("circle", { r: r * (c.core || 0.42), fill: "#fff" }, g);
    return { g, b, core, rings };
  }
  function star4(parent, x, y, r, fill) {
    const k = r * 0.14;
    return el("path", { d: `M ${x} ${y - r} Q ${x + k} ${y - k} ${x + r} ${y} Q ${x + k} ${y + k} ${x} ${y + r} Q ${x - k} ${y + k} ${x - r} ${y} Q ${x - k} ${y - k} ${x} ${y - r} Z`, fill }, parent);
  }
  function stars(parent, n, box, cols, seed) {
    const R = rng(seed);
    const g = el("g", {}, parent);
    for (let i = 0; i < n; i++) {
      const x = box[0] + R() * (box[2] - box[0]);
      const y = box[1] + R() * (box[3] - box[1]);
      const c = cols[Math.floor(R() * cols.length)];
      const k = R();
      if (k < 0.3) star4(g, x, y, 5 + R() * 9, c);
      else if (k < 0.45) {
        el("circle", { cx: x, cy: y, r: 9 + R() * 7, fill: c, opacity: 0.25 }, g);
        el("circle", { cx: x, cy: y, r: 3.5 + R() * 2, fill: "#d9fff4" }, g);
      } else el("circle", { cx: x, cy: y, r: 1 + R() * 2.2, fill: c }, g);
    }
    return g;
  }
  function pill(parent, x, y, l, w, a, fill, op) {
    return el("rect", { x: x - l / 2, y: y - w / 2, width: l, height: w, rx: w / 2, fill, opacity: op == null ? 1 : op, transform: `rotate(${a} ${x} ${y})` }, parent);
  }
  /* Folha chapada com nervuras; base da moldura de primeiro plano. */
  function leaf(parent, x, y, len, wid, ang, fill, vein, rim) {
    const g = el("g", { transform: `translate(${x} ${y}) rotate(${ang})` }, parent);
    const d = `M 0 0 C ${len * 0.22} ${-wid}, ${len * 0.72} ${-wid * 0.9}, ${len} 0 C ${len * 0.72} ${wid * 0.9}, ${len * 0.22} ${wid}, 0 0 Z`;
    if (rim) el("path", { d, fill: rim, transform: "translate(5,-5)" }, g);
    el("path", { d, fill }, g);
    if (vein) {
      el("path", { d: `M ${len * 0.05} 0 L ${len * 0.9} 0`, stroke: vein, "stroke-width": wid * 0.07, "stroke-linecap": "round", fill: "none" }, g);
      for (let i = 1; i < 5; i++) {
        const q = 0.14 + i * 0.15;
        const off = wid * 0.55 * (1 - Math.abs(q - 0.5));
        ["-", ""].forEach((sg) => el("path", { d: `M ${len * q} 0 L ${len * (q + 0.12)} ${sg}${off}`, stroke: vein, "stroke-width": wid * 0.05, "stroke-linecap": "round", fill: "none" }, g));
      }
    }
    return g;
  }
  /* Migalha facetada com gotas de chocolate e farelos. */
  function crumb(parent, x, y, s) {
    const g = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, parent);
    el("path", { d: "M -66 28 L -74 -6 L -46 -42 L -6 -56 L 40 -46 L 70 -14 L 72 22 L 40 42 L -28 44 Z", fill: "#ffe48a", transform: "translate(0,-4)" }, g);
    el("path", { d: "M -66 28 L -74 -6 L -46 -42 L -6 -56 L 40 -46 L 70 -14 L 72 22 L 40 42 L -28 44 Z", fill: "#f39a1f" }, g);
    el("path", { d: "M -74 -6 L -46 -42 L -6 -56 L 40 -46 L 70 -14 L 20 -4 L -30 -8 Z", fill: "#ffcf4a" }, g);
    el("path", { d: "M -46 -42 L -6 -56 L 12 -30 L -30 -8 Z", fill: "#ffe9a0" }, g);
    el("path", { d: "M 20 -4 L 70 -14 L 72 22 L 40 42 Z", fill: "#c9620f" }, g);
    el("path", { d: "M -66 28 L -30 -8 L 20 -4 L 40 42 L -28 44 Z", fill: "#e5801a" }, g);
    [[-22, 14, 11], [24, 18, 8], [-44, -8, 7], [8, -26, 9], [46, -18, 6]].forEach((c) => {
      el("ellipse", { cx: c[0], cy: c[1], rx: c[2] * 1.15, ry: c[2], fill: "#5b1a10" }, g);
      el("ellipse", { cx: c[0] - c[2] * 0.3, cy: c[1] - c[2] * 0.35, rx: c[2] * 0.35, ry: c[2] * 0.22, fill: "#b4553a" }, g);
    });
    ticks(g, 22, [-58, -38, 60, 34], { color: "#fff0b3", len: 5, width: 2.6, opacity: 0.8 }, 77);
    return g;
  }

  /* ---- paletas das formigas ---- */
  const PAL = {
    fogo: {
      top: "#ffd21f", mid: "#ff7a12", low: "#c2150f", deep: "#6b0a2c", band: "#a8120f",
      shade: "#8e0d22", shine: "#fff0a0", rim: "#fff3ad", leg: "#b3161f", legHi: "#ff8a2a", legFar: "#5d0b3a", legFarHi: "#8c1747",
      ant: "#a3141e", antHi: "#ffae2e", antFar: "#5d0b3a", mand: "#ffb323", mandDark: "#a0160f", tooth: "#fff4c6",
      socket: "#1a0547", ring: "#ffd83b", bloom: "#ffb400", brow: "#3a0528", mouth: "#2a0326", hair: "#6b0a2c",
    },
    noite: {
      top: "#39d6ff", mid: "#3a2fe0", low: "#5a12c0", deep: "#14056a", band: "#1d0a86",
      shade: "#170a7a", shine: "#c8fbff", rim: "#8ff6ff", leg: "#2015a8", legHi: "#4f7dff", legFar: "#0f0660", legFarHi: "#2b1b95",
      ant: "#1d128c", antHi: "#5ad0ff", antFar: "#0f0660", mand: "#8a4dff", mandDark: "#280f9c", tooth: "#dff9ff",
      socket: "#050228", ring: "#4fa8ff", bloom: "#3f9dff", brow: "#050228", mouth: "#040120", hair: "#0d0555",
    },
    /* versões em contraluz para o plano do sol */
    fogoSombra: {
      top: "#c2185b", mid: "#7a1250", low: "#2a0a5e", deep: "#17063f", band: "#3d0a5a",
      shade: "#1c0748", shine: "#ffd98a", rim: "#fff6a0", leg: "#32095c", legHi: "#8c1a6a", legFar: "#1c0748", legFarHi: "#32095c",
      ant: "#32095c", antHi: "#c2185b", antFar: "#1c0748", mand: "#a3144f", mandDark: "#32095c", tooth: "#fff4c6",
      socket: "#0a0228", ring: "#ffe45c", bloom: "#ffd000", brow: "#0a0228", mouth: "#0a0228", hair: "#17063f",
    },
    noiteSombra: {
      top: "#2a7be0", mid: "#1c1aa8", low: "#0e0a6e", deep: "#08043f", band: "#0b0758",
      shade: "#0a0660", shine: "#a8e8ff", rim: "#fffbc4", leg: "#120c7c", legHi: "#2a55d0", legFar: "#090550", legFarHi: "#120c7c",
      ant: "#120c7c", antHi: "#3a7ee8", antFar: "#090550", mand: "#3a2ad0", mandDark: "#120c7c", tooth: "#eaffff",
      socket: "#03011f", ring: "#fff36b", bloom: "#fff36b", brow: "#03011f", mouth: "#03011f", hair: "#08043f",
    },
  };

  const HEAD = "M 70 -36 C 72 -86, 122 -108, 166 -98 C 208 -90, 230 -56, 222 -18 C 218 10, 190 30, 150 34 C 106 38, 68 18, 70 -36 Z";
  const THOR = "M -74 4 C -76 -30, -38 -50, 6 -44 C 44 -48, 78 -32, 80 -8 C 82 20, 46 40, 2 40 C -42 42, -74 34, -74 4 Z";
  const GAST = "M -100 6 C -118 -46, -180 -86, -238 -76 C -304 -66, -332 -14, -322 32 C -312 78, -240 98, -176 80 C -128 68, -94 42, -100 6 Z";
  const MAND = "M -14 -16 C 30 -30, 84 -20, 112 28 C 92 14, 72 12, 60 14 L 55 28 L 44 15 L 37 30 L 26 16 L 18 28 L 6 15 C -6 12, -18 4, -14 -16 Z";

  /* cria uma formiga em vista lateral; pose(p) a posiciona */
  function makeAnt(parent, svg, id, pal) {
    const P = PAL[pal] || pal;
    const root = el("g", { id }, parent);
    const shadow = el("ellipse", { rx: 10, ry: 10, fill: "#000", opacity: 0 }, root);

    const body = lin(svg, id + "-g1", 0, -60, 0, 60, [[0, P.top], [0.38, P.mid], [1, P.low]]);
    const gBody = lin(svg, id + "-g2", -180, -90, -220, 96, [[0, P.top], [0.42, P.mid], [1, P.low]]);
    const hBody = lin(svg, id + "-g3", 170, -108, 120, 40, [[0, P.top], [0.45, P.mid], [1, P.low]]);
    const eyeBloom = rad(svg, id + "-g4", 0, 0, 64, [[0, P.bloom, 0.75], [1, P.bloom, 0]]);

    /* pernas em coordenadas de cena (para os pés ficarem cravados no chão) */
    function mkLeg(parentG, far) {
      const col = far ? P.legFar : P.leg;
      const hi = far ? P.legFarHi : P.legHi;
      const g = el("g", { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, parentG);
      const tarsus = el("path", { stroke: col }, g);
      const tibia = el("path", { stroke: col }, g);
      const spines = el("path", { stroke: col }, g);
      const femur = el("path", { stroke: col }, g);
      const hi1 = el("path", { stroke: hi }, g);
      const hi2 = el("path", { stroke: hi }, g);
      const knee = el("circle", { fill: hi, stroke: "none" }, g);
      const hip = el("circle", { fill: col, stroke: "none" }, g);
      return { tarsus, tibia, femur, spines, hi1, hi2, knee, hip };
    }
    const farLegG = el("g", {}, root);
    const farLegs = [mkLeg(farLegG, true), mkLeg(farLegG, true), mkLeg(farLegG, true)];

    /* tronco */
    const tBody = el("g", {}, root);
    const gGroup = el("g", {}, tBody);
    const gRim = el("path", { d: GAST, fill: P.rim }, gGroup);
    el("path", { d: GAST, fill: gBody }, gGroup);
    const gc = el("clipPath", { id: id + "-cg" }, defsOf(svg));
    el("path", { d: GAST }, gc);
    const gDet = el("g", { "clip-path": `url(#${id}-cg)` }, gGroup);
    el("path", { d: "M -96 10 C -130 80, -240 110, -330 40 L -340 120 L -90 120 Z", fill: P.shade, opacity: 0.8 }, gDet);
    [-152, -204, -258].forEach((bx, i) => {
      el("path", { d: `M ${bx} -100 C ${bx - 34} -40, ${bx - 34} 40, ${bx - 4} 110`, stroke: P.band, "stroke-width": 15 - i * 2, fill: "none", opacity: 0.9 }, gDet);
      el("path", { d: `M ${bx + 11} -100 C ${bx - 23} -40, ${bx - 23} 40, ${bx + 7} 110`, stroke: P.top, "stroke-width": 3.5, fill: "none", opacity: 0.55 }, gDet);
    });
    pill(gDet, -232, -52, 62, 13, -8, P.shine, 0.85);
    pill(gDet, -182, -48, 22, 11, 24, P.shine, 0.75);
    pill(gDet, -282, -34, 16, 9, -38, P.shine, 0.7);
    ticks(gDet, 24, [-315, -40, -120, 78], { color: P.deep, len: 7, width: 3, opacity: 0.55, angle: 80 }, 11);
    /* pelos da cauda */
    const gHair = el("g", { stroke: P.hair, "stroke-width": 3.2, "stroke-linecap": "round" }, gGroup);
    [[-318, 10, -346, 2], [-322, 34, -350, 40], [-308, 58, -330, 74], [-296, -40, -318, -60], [-250, 92, -256, 112], [-200, 92, -200, 112]].forEach((q) => el("line", { x1: q[0], y1: q[1], x2: q[2], y2: q[3] }, gHair));

    /* pecíolo */
    el("ellipse", { cx: -85, cy: 2, rx: 25, ry: 30, fill: P.rim, transform: "translate(3 -3)" }, tBody);
    el("ellipse", { cx: -85, cy: 2, rx: 25, ry: 30, fill: body }, tBody);
    el("path", { d: "M -96 -22 L -88 -48 L -74 -22 Z", fill: P.low }, tBody);
    el("ellipse", { cx: -90, cy: -8, rx: 7, ry: 12, fill: P.shine, opacity: 0.7, transform: "rotate(-14 -90 -8)" }, tBody);

    /* tórax */
    const tRim = el("path", { d: THOR, fill: P.rim }, tBody);
    el("path", { d: THOR, fill: body }, tBody);
    const tc = el("clipPath", { id: id + "-ct" }, defsOf(svg));
    el("path", { d: THOR }, tc);
    const tDet = el("g", { "clip-path": `url(#${id}-ct)` }, tBody);
    el("path", { d: "M -80 14 C -30 44, 40 40, 88 2 L 90 60 L -86 60 Z", fill: P.shade, opacity: 0.85 }, tDet);
    el("path", { d: "M -26 -50 C -36 -20, -34 12, -22 44", stroke: P.band, "stroke-width": 7, fill: "none", opacity: 0.8 }, tDet);
    el("path", { d: "M 26 -50 C 18 -20, 20 12, 30 40", stroke: P.band, "stroke-width": 6, fill: "none", opacity: 0.8 }, tDet);
    pill(tDet, -2, -30, 34, 9, -4, P.shine, 0.8);
    pill(tDet, 50, -28, 14, 7, 14, P.shine, 0.65);
    ticks(tDet, 12, [-60, -10, 66, 26], { color: P.deep, len: 6, width: 2.6, opacity: 0.55, angle: 70 }, 23);
    const tHair = el("g", { stroke: P.hair, "stroke-width": 3, "stroke-linecap": "round" }, tBody);
    [[-46, -38, -52, -56], [-14, -44, -14, -62], [18, -46, 22, -64], [50, -40, 58, -56]].forEach((q) => el("line", { x1: q[0], y1: q[1], x2: q[2], y2: q[3] }, tHair));

    const nearLegG = el("g", {}, root);
    const nearLegs = [mkLeg(nearLegG, false), mkLeg(nearLegG, false), mkLeg(nearLegG, false)];

    /* cabeça */
    const tHead = el("g", {}, root);
    const head = el("g", {}, tHead);

    function mkAntenna(far) {
      const g = el("g", { fill: "none", "stroke-linecap": "round", stroke: far ? P.antFar : P.ant }, head);
      const scape = el("path", { "stroke-width": 11 }, g);
      const funi = el("path", { "stroke-width": 8 }, g);
      const hi = el("path", { "stroke-width": 3, stroke: far ? P.legFarHi : P.antHi }, g);
      const beads = el("g", { fill: far ? P.legFarHi : P.antHi, stroke: "none" }, g);
      const dots = [0, 1, 2, 3, 4].map(() => el("circle", { r: 3.3 }, beads));
      const club = el("ellipse", { rx: 15, ry: 9, fill: far ? P.antFar : P.ant, stroke: "none" }, g);
      const clubHi = el("ellipse", { rx: 6, ry: 3, fill: far ? P.legFarHi : P.antHi, stroke: "none" }, g);
      return { scape, funi, hi, dots, club, clubHi };
    }
    const antFar = mkAntenna(true);
    const mandFar = el("g", {}, head);
    el("path", { d: MAND, fill: P.tooth, transform: "scale(1 -1) translate(0 -3)", opacity: 0.55 }, mandFar);
    el("path", { d: MAND, fill: lin(svg, id + "-g6", 0, 24, 60, -30, [[0, P.mandDark], [1, P.mand]]), transform: "scale(1 -1)" }, mandFar);
    el("path", { d: "M 8 -13 C 34 -18, 64 -14, 82 8", stroke: P.deep, "stroke-width": 4, fill: "none", opacity: 0.6, "stroke-linecap": "round", transform: "scale(1 -1)" }, mandFar);

    const mouth = el("ellipse", { cx: 208, cy: 6, rx: 22, ry: 15, fill: P.mouth }, head);

    const hRim = el("path", { d: HEAD, fill: P.rim }, head);
    el("path", { d: HEAD, fill: hBody }, head);
    const hc = el("clipPath", { id: id + "-ch" }, defsOf(svg));
    el("path", { d: HEAD }, hc);
    const hDet = el("g", { "clip-path": `url(#${id}-ch)` }, head);
    el("path", { d: "M 60 -6 C 92 38, 172 44, 232 -4 L 236 60 L 56 60 Z", fill: P.shade, opacity: 0.85 }, hDet);
    el("path", { d: "M 70 -70 C 94 -44, 94 -8, 76 22", stroke: P.band, "stroke-width": 8, fill: "none", opacity: 0.7 }, hDet);
    pill(hDet, 128, -84, 50, 11, -9, P.shine, 0.85);
    pill(hDet, 96, -66, 14, 8, -44, P.shine, 0.7);
    ticks(hDet, 14, [84, -4, 206, 26], { color: P.deep, len: 5.5, width: 2.6, opacity: 0.6, angle: 88 }, 41);
    const hDots = el("g", { fill: P.deep, opacity: 0.45 }, hDet);
    [[104, -24], [116, -10], [96, -6], [128, 6], [176, 12], [190, 2]].forEach((d) => el("circle", { cx: d[0], cy: d[1], r: 2.6 }, hDots));
    el("circle", { cx: 182, cy: -90, r: 9, fill: P.deep, opacity: 0.8 }, hDet);

    function mkEye(cx, cy, R, clip) {
      const w = el("g", { transform: `translate(${cx} ${cy})` }, head);
      if (clip) w.setAttribute("clip-path", `url(#${id}-ch-e)`);
      el("circle", { r: R * 2.7, fill: eyeBloom, style: "mix-blend-mode:screen" }, w);
      el("circle", { r: R, fill: P.socket }, w);
      const ring = el("circle", { r: R * 0.74, fill: P.ring }, w);
      const core = el("circle", { r: R * 0.46, fill: "#fff" }, w);
      const cid = `${id}-lid-${cx}`;
      const lc = el("clipPath", { id: cid }, defsOf(svg));
      el("circle", { r: R }, lc);
      const lidWrap = el("g", { "clip-path": `url(#${cid})` }, w);
      const lid = el("g", {}, lidWrap);
      el("path", { d: `M ${-R * 1.5} ${-R * 2} H ${R * 1.5} V ${-R * 0.1} H ${-R * 1.5} Z`, fill: P.mid }, lid);
      return { w, ring, core, lid, R };
    }
    const ec = el("clipPath", { id: id + "-ch-e" }, defsOf(svg));
    el("path", { d: HEAD, transform: "translate(-196 48)" }, ec);
    const eyeFar = mkEye(196, -48, 16, true);
    const eyeNear = mkEye(146, -46, 25, false);
    /* a sobrancelha fica por cima de tudo */
    const browN = el("rect", { x: -32, y: -8, width: 64, height: 15, rx: 7.5, fill: P.brow }, head);
    const browF = el("rect", { x: -20, y: -6, width: 38, height: 11, rx: 5.5, fill: P.brow }, head);
    const mandNear = el("g", {}, head);
    el("path", { d: MAND, fill: P.tooth, transform: "translate(0 -3)" }, mandNear);
    el("path", { d: MAND, fill: lin(svg, id + "-g5", 0, -24, 40, 30, [[0, P.mand], [1, P.mandDark]]) }, mandNear);
    pill(mandNear, 44, -12, 34, 6, 6, P.shine, 0.8);
    pill(mandNear, 84, 4, 12, 5, 42, P.shine, 0.7);
    const antNear = mkAntenna(false);

    const hips = [[46, 26], [6, 32], [-38, 28]];
    const LEN = [[72, 86, 34], [80, 96, 38], [90, 108, 42]];

    function drawLeg(L, i, far, H, F, s, flip, wide) {
      const [l1, l2, l3] = LEN[i].map((v) => v * s);
      const dir = (i === 0 ? 1 : i === 1 ? 0.55 : -1) * flip;
      const A = [F[0] - dir * l3 * 0.86, F[1] - l3 * 0.5];
      const dx = A[0] - H[0];
      const dy = A[1] - H[1];
      const d = Math.min(Math.hypot(dx, dy), (l1 + l2) * 0.998);
      const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
      const b = Math.atan2(dy, dx);
      const k1 = [H[0] + l1 * Math.cos(b + a), H[1] + l1 * Math.sin(b + a)];
      const k2 = [H[0] + l1 * Math.cos(b - a), H[1] + l1 * Math.sin(b - a)];
      const K = k1[1] < k2[1] ? k1 : k2;
      /* se o alvo está longe, o tornozelo acompanha a perna esticada */
      const An = [H[0] + (dx / (Math.hypot(dx, dy) || 1)) * d, H[1] + (dy / (Math.hypot(dx, dy) || 1)) * d];
      const w = wide * s;
      const fx = (n) => n.toFixed(1);
      L.femur.setAttribute("d", `M ${fx(H[0])} ${fx(H[1])} L ${fx(K[0])} ${fx(K[1])}`);
      L.femur.setAttribute("stroke-width", 23 * w);
      L.tibia.setAttribute("d", `M ${fx(K[0])} ${fx(K[1])} L ${fx(An[0])} ${fx(An[1])}`);
      L.tibia.setAttribute("stroke-width", 15 * w);
      L.tarsus.setAttribute("d", `M ${fx(An[0])} ${fx(An[1])} L ${fx(F[0])} ${fx(F[1])} M ${fx(F[0])} ${fx(F[1])} l ${fx(dir * 11 * s)} ${fx(-5 * s)} M ${fx(F[0])} ${fx(F[1])} l ${fx(dir * 10 * s)} ${fx(4 * s)}`);
      L.tarsus.setAttribute("stroke-width", 8.5 * w);
      /* espinhos da tíbia */
      const m1 = [K[0] + (An[0] - K[0]) * 0.45, K[1] + (An[1] - K[1]) * 0.45];
      const m2 = [K[0] + (An[0] - K[0]) * 0.72, K[1] + (An[1] - K[1]) * 0.72];
      const sx = -dir * 12 * s;
      L.spines.setAttribute("d", `M ${fx(m1[0])} ${fx(m1[1])} l ${fx(sx)} ${fx(-7 * s)} M ${fx(m2[0])} ${fx(m2[1])} l ${fx(sx)} ${fx(-7 * s)}`);
      L.spines.setAttribute("stroke-width", 4 * w);
      const h1 = 4.5 * s;
      L.hi1.setAttribute("d", `M ${fx(H[0] + (K[0] - H[0]) * 0.22)} ${fx(H[1] + (K[1] - H[1]) * 0.22 - h1)} L ${fx(H[0] + (K[0] - H[0]) * 0.8)} ${fx(H[1] + (K[1] - H[1]) * 0.8 - h1)}`);
      L.hi1.setAttribute("stroke-width", 4.5 * w);
      L.hi2.setAttribute("d", `M ${fx(K[0] + (An[0] - K[0]) * 0.14)} ${fx(K[1] + (An[1] - K[1]) * 0.14 - h1 * 0.5)} L ${fx(K[0] + (An[0] - K[0]) * 0.34)} ${fx(K[1] + (An[1] - K[1]) * 0.34 - h1 * 0.5)}`);
      L.hi2.setAttribute("stroke-width", 3.5 * w);
      L.knee.setAttribute("cx", fx(K[0]));
      L.knee.setAttribute("cy", fx(K[1]));
      L.knee.setAttribute("r", fx(8 * w));
      L.hip.setAttribute("cx", fx(H[0]));
      L.hip.setAttribute("cy", fx(H[1]));
      L.hip.setAttribute("r", fx(16 * w));
    }

    function drawAntenna(A, a1, a2) {
      const sx = 182;
      const sy = -90;
      const r1 = (a1 * Math.PI) / 180;
      const r2 = (a2 * Math.PI) / 180;
      const ex = sx + Math.cos(r1) * 84;
      const ey = sy + Math.sin(r1) * 84;
      const tx = ex + Math.cos(r2) * 108;
      const ty = ey + Math.sin(r2) * 108;
      A.scape.setAttribute("d", `M ${sx} ${sy} L ${ex.toFixed(1)} ${ey.toFixed(1)}`);
      A.funi.setAttribute("d", `M ${ex.toFixed(1)} ${ey.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`);
      A.hi.setAttribute("d", `M ${(sx + (ex - sx) * 0.2).toFixed(1)} ${(sy + (ey - sy) * 0.2).toFixed(1)} L ${(sx + (ex - sx) * 0.75).toFixed(1)} ${(sy + (ey - sy) * 0.75).toFixed(1)}`);
      A.dots.forEach((d, i) => {
        const q = 0.14 + i * 0.17;
        d.setAttribute("cx", (ex + (tx - ex) * q).toFixed(1));
        d.setAttribute("cy", (ey + (ty - ey) * q).toFixed(1));
      });
      const tf = `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${a2.toFixed(1)})`;
      A.club.setAttribute("transform", tf);
      A.clubHi.setAttribute("transform", tf + " translate(-1 -3)");
    }

    const api = {
      root,
      /* transforma um ponto local em coordenada de cena */
      point(p, lx, ly) {
        const r = ((p.rot || 0) * Math.PI) / 180;
        const fl = p.flip || 1;
        return [p.x + fl * p.s * (lx * Math.cos(r) - ly * Math.sin(r)), p.y + p.s * (lx * Math.sin(r) + ly * Math.cos(r))];
      },
      headPoint(p, lx, ly) {
        const hr = ((p.head || 0) * Math.PI) / 180;
        const nx = 62 + (lx - 62) * Math.cos(hr) - (ly + 16) * Math.sin(hr);
        const ny = -16 + (lx - 62) * Math.sin(hr) + (ly + 16) * Math.cos(hr);
        return api.point(p, nx, ny);
      },
      pose(p) {
        const fl = p.flip || 1;
        const sx = p.sx == null ? 1 : p.sx;
        const sy = p.sy == null ? 1 : p.sy;
        const T = `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) scale(${(fl * p.s * sx).toFixed(4)} ${(p.s * sy).toFixed(4)}) rotate(${(p.rot || 0).toFixed(2)})`;
        tBody.setAttribute("transform", T);
        tHead.setAttribute("transform", T);
        gGroup.setAttribute("transform", `rotate(${(p.gaster || 0).toFixed(2)} -96 4)`);
        head.setAttribute("transform", `rotate(${(p.head || 0).toFixed(2)} 62 -16)`);
        const rx = p.rimX == null ? 5 : p.rimX;
        const ry = p.rimY == null ? -5 : p.rimY;
        const rimT = `translate(${rx} ${ry})`;
        gRim.setAttribute("transform", rimT);
        tRim.setAttribute("transform", rimT);
        hRim.setAttribute("transform", rimT);
        const m = p.mand == null ? 0.1 : p.mand;
        mandNear.setAttribute("transform", `translate(204 12) rotate(${(4 + m * 30).toFixed(2)})`);
        mandFar.setAttribute("transform", `translate(200 2) rotate(${(-2 - m * 24).toFixed(2)})`);
        mouth.setAttribute("ry", (10 + m * 26).toFixed(1));
        mouth.setAttribute("rx", (20 + m * 12).toFixed(1));

        /* olhos */
        const look = p.look || [0, 0];
        [eyeNear, eyeFar].forEach((e, i) => {
          const R = e.R;
          e.ring.setAttribute("cx", (look[0] * R * 0.18).toFixed(2));
          e.ring.setAttribute("cy", (look[1] * R * 0.18).toFixed(2));
          e.core.setAttribute("cx", (look[0] * R * 0.34).toFixed(2));
          e.core.setAttribute("cy", (look[1] * R * 0.34).toFixed(2));
          const lid = p.lid == null ? 0.2 : p.lid;
          e.lid.setAttribute("transform", `rotate(${((p.brow || 0) * 0.7).toFixed(1)}) translate(0 ${(-R * 1.05 + lid * R * 1.25).toFixed(2)})`);
        });
        const br = p.brow || 0;
        const browY = p.browY == null ? 0 : p.browY;
        browN.setAttribute("transform", `translate(146 ${(-72 + browY).toFixed(1)}) rotate(${br.toFixed(1)})`);
        browF.setAttribute("transform", `translate(198 ${(-68 + browY * 0.8).toFixed(1)}) rotate(${(br * 0.9).toFixed(1)})`);

        drawAntenna(antNear, p.a1 == null ? -60 : p.a1, p.a2 == null ? 12 : p.a2);
        drawAntenna(antFar, p.a1f == null ? -80 : p.a1f, p.a2f == null ? -8 : p.a2f);

        /* pernas */
        const feet = p.feet;
        [nearLegs, farLegs].forEach((legs, side) => {
          legs.forEach((L, i) => {
            const hipL = hips[i];
            const H = api.point(p, hipL[0] + (side ? 12 : 0), hipL[1] - (side ? 4 : 0));
            const F = feet[side * 3 + i];
            drawLeg(L, i, !!side, H, F, p.s, fl, 1);
          });
        });

        if (p.ground != null) {
          const air = Math.max(0, p.ground - p.y - 80 * p.s);
          shadow.setAttribute("cx", (p.x - fl * 60 * p.s).toFixed(1));
          shadow.setAttribute("cy", (p.ground + 2).toFixed(1));
          shadow.setAttribute("rx", (300 * p.s * Math.max(0.3, 1 - air / 700)).toFixed(1));
          shadow.setAttribute("ry", (34 * p.s * Math.max(0.3, 1 - air / 700)).toFixed(1));
          shadow.setAttribute("fill", p.shadow || "#000");
          shadow.setAttribute("opacity", p.shadowOp == null ? 0.9 : p.shadowOp);
        }
      },
    };
    return api;
  }

  /* Marcha em trípode de forma fechada: dada a distância andada, devolve os 6 pés. */
  function gaitFeet(ant, p, dist, ground, opts) {
    opts = opts || {};
    const fl = p.flip || 1;
    const stride = (opts.stride || 62) * p.s;
    const lift = (opts.lift || 34) * p.s;
    const spread = [128, 26, -112];
    const phase = [0, 0.5, 0, 0.5, 0, 0.5];
    const out = [];
    for (let i = 0; i < 6; i++) {
      const row = i % 3;
      const far = i >= 3;
      const baseX = p.x0 + fl * p.s * (spread[row] + (far ? 26 : 0));
      const u = dist / (stride * 2) + phase[far ? i - 3 + 1 : i];
      const cyc = Math.floor(u);
      const f = u - cyc;
      let fx;
      let fy = ground - (far ? 12 : 0) * p.s;
      if (f < 0.72) {
        fx = baseX + fl * (cyc + 0.5) * stride * 2;
      } else {
        const q = (f - 0.72) / 0.28;
        const e = q * q * (3 - 2 * q);
        fx = baseX + fl * (cyc + 0.5 + e) * stride * 2;
        fy -= Math.sin(q * Math.PI) * lift;
      }
      out.push([fx, fy]);
    }
    return out;
  }

  /* Sombra projetada chapada: copia a pose de uma formiga em um tom só. */
  function flatten(ant, color) {
    ant.root.querySelectorAll("*").forEach((n) => {
      const tag = n.tagName.toLowerCase();
      if (["clippath", "lineargradient", "radialgradient", "stop", "defs"].includes(tag)) return;
      if ((n.getAttribute("style") || "").includes("screen")) { n.setAttribute("opacity", 0); return; }
      if (n.getAttribute("fill") && n.getAttribute("fill") !== "none") n.setAttribute("fill", color);
      if (n.getAttribute("stroke") && n.getAttribute("stroke") !== "none") n.setAttribute("stroke", color);
      if (n.getAttribute("opacity") && tag !== "g") n.setAttribute("opacity", 1);
    });
    return ant;
  }
  /* ---- peças genéricas: use para qualquer personagem, não só formiga ---- */

  /* Parte do corpo: cópia em tom claro deslocada atrás (contorno de luz) + forma + grupo de detalhe recortado.
     Desenhe sombra chapada, faixas, brilhos e marquinhas em .detalhe: tudo fica preso dentro da silhueta. */
  function part(parent, svg, id, d, o) {
    o = o || {};
    const g = el("g", {}, parent);
    const rimEl = o.rim ? el("path", { d, fill: o.rim, transform: `translate(${o.rimX == null ? 5 : o.rimX} ${o.rimY == null ? -5 : o.rimY})` }, g) : null;
    const main = el("path", { d, fill: o.fill || "#fff" }, g);
    const cp = el("clipPath", { id: id + "-c" }, defsOf(svg));
    el("path", { d }, cp);
    const detalhe = el("g", { "clip-path": `url(#${id}-c)` }, g);
    return { g, rimEl, main, detalhe };
  }

  /* Olho do estilo: órbita escura, anel colorido, núcleo branco, halo em screen, pálpebra e sobrancelha. */
  function eye(parent, svg, id, x, y, R, c) {
    const w = el("g", { transform: `translate(${x} ${y})` }, parent);
    const halo = c.bloom || c.ring;
    const bloom = rad(svg, id + "-b", 0, 0, R * 2.7, [[0, halo, c.bloomOp == null ? 0.7 : c.bloomOp], [1, halo, 0]]);
    el("circle", { r: R * 2.7, fill: bloom, style: "mix-blend-mode:screen" }, w);
    el("circle", { r: R, fill: c.socket || "#050228" }, w);
    const ring = el("circle", { r: R * 0.74, fill: c.ring }, w);
    const core = el("circle", { r: R * 0.46, fill: "#fff" }, w);
    const lc = el("clipPath", { id: id + "-l" }, defsOf(svg));
    el("circle", { r: R }, lc);
    const lidWrap = el("g", { "clip-path": `url(#${id}-l)` }, w);
    const lid = el("path", { d: `M ${-R * 1.5} ${-R * 2} H ${R * 1.5} V ${-R * 0.1} H ${-R * 1.5} Z`, fill: c.lid || "#333" }, lidWrap);
    const brow = c.brow ? el("rect", { x: -R * 1.25, y: -R * 0.3, width: R * 2.5, height: R * 0.6, rx: R * 0.3, fill: c.brow }, w) : null;
    return {
      g: w,
      ring,
      core,
      lid,
      brow,
      /* olhar lx,ly em -1..1; fechado 0..1; angulo positivo = bravo para quem olha à direita */
      set(lx, ly, fechado, angulo) {
        ring.setAttribute("cx", (lx * R * 0.18).toFixed(2));
        ring.setAttribute("cy", (ly * R * 0.18).toFixed(2));
        core.setAttribute("cx", (lx * R * 0.34).toFixed(2));
        core.setAttribute("cy", (ly * R * 0.34).toFixed(2));
        const a = angulo || 0;
        lid.setAttribute("transform", `rotate(${(a * 0.7).toFixed(1)}) translate(0 ${(-R * 1.05 + (fechado || 0) * R * 1.25).toFixed(2)})`);
        if (brow) brow.setAttribute("transform", `translate(0 ${(-R * 1.15).toFixed(2)}) rotate(${a.toFixed(1)})`);
      },
    };
  }

  /* Membro de dois ossos com IK: passe ombro e alvo em coordenadas de cena e a mão/pé fica cravado. */
  function limb(parent, c) {
    const g = el("g", { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, parent);
    const rimL = c.rim ? el("path", { stroke: c.rim, "stroke-width": c.w1, transform: `translate(${c.rimX == null ? 3 : c.rimX} ${c.rimY == null ? -3 : c.rimY})` }, g) : null;
    const low = el("path", { stroke: c.color, "stroke-width": c.w2 }, g);
    const up = el("path", { stroke: c.color, "stroke-width": c.w1 }, g);
    const hi = c.hi ? el("path", { stroke: c.hi, "stroke-width": Math.max(2, c.w1 * 0.22) }, g) : null;
    return {
      g,
      /* a espessura nasce fixa: chame escala(k) quando o personagem muda de tamanho */
      escala(k) {
        low.setAttribute("stroke-width", (c.w2 * k).toFixed(2));
        up.setAttribute("stroke-width", (c.w1 * k).toFixed(2));
        if (hi) hi.setAttribute("stroke-width", Math.max(2, c.w1 * 0.22 * k).toFixed(2));
        if (rimL) rimL.setAttribute("stroke-width", (c.w1 * k).toFixed(2));
      },
      /* devolve a ponta real, com .joelho: se o alvo passa do alcance o membro encurta, e a mão ou a pata devem usar este ponto */
      set(H, F, l1, l2, dobra) {
        const dx = F[0] - H[0];
        const dy = F[1] - H[1];
        const L = Math.hypot(dx, dy) || 1;
        const d = Math.min(L, (l1 + l2) * 0.998);
        const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) * (dobra || 1);
        const b = Math.atan2(dy, dx);
        const K = [H[0] + l1 * Math.cos(b + a), H[1] + l1 * Math.sin(b + a)];
        const E = [H[0] + (dx / L) * d, H[1] + (dy / L) * d];
        up.setAttribute("d", `M ${H[0].toFixed(1)} ${H[1].toFixed(1)} L ${K[0].toFixed(1)} ${K[1].toFixed(1)}`);
        low.setAttribute("d", `M ${K[0].toFixed(1)} ${K[1].toFixed(1)} L ${E[0].toFixed(1)} ${E[1].toFixed(1)}`);
        if (hi) hi.setAttribute("d", `M ${(H[0] + (K[0] - H[0]) * 0.2).toFixed(1)} ${(H[1] + (K[1] - H[1]) * 0.2 - c.w1 * 0.2).toFixed(1)} L ${(H[0] + (K[0] - H[0]) * 0.8).toFixed(1)} ${(H[1] + (K[1] - H[1]) * 0.8 - c.w1 * 0.2).toFixed(1)}`);
        if (rimL) rimL.setAttribute("d", `M ${H[0].toFixed(1)} ${H[1].toFixed(1)} L ${K[0].toFixed(1)} ${K[1].toFixed(1)} L ${E[0].toFixed(1)} ${E[1].toFixed(1)}`);
        E.joelho = K;
        return E;
      },
    };
  }

  /* Tentáculo: uma linha de centro calculada por pose, afinando até a ponta, com a barriga clara e ventosas. */
  function arm(parent, c) {
    const g = el("g", {}, parent);
    const rim = c.rim ? el("path", { fill: c.rim }, g) : null;
    const body = el("path", { fill: c.color }, g);
    const raiz = el("circle", { fill: c.color }, g);
    const under = el("path", { fill: c.under }, g);
    const hi = el("path", { fill: "none", stroke: c.hi || c.under, "stroke-linecap": "round" }, g);
    const N = 18;
    const suckers = [];
    if (c.sucker) {
      for (let i = 2; i < N - 1; i++) {
        const a = el("circle", { fill: c.sucker }, g);
        const b = el("circle", { fill: c.suckerIn }, g);
        suckers.push({ i, a, b });
      }
    }
    return {
      g,
      /* root em cena; ang e curl em graus; target puxa a ponta até um ponto (peso 0..1) */
      set(root, o) {
        const pts = [];
        let x = root[0];
        let y = root[1];
        const seg = o.len / N;
        const a0 = (o.ang * Math.PI) / 180;
        const cu = ((o.curl || 0) * Math.PI) / 180;
        const wa = ((o.wave || 0) * Math.PI) / 180;
        for (let i = 0; i <= N; i++) {
          pts.push([x, y]);
          const q = i / N;
          const a = a0 + cu * q + wa * Math.sin((o.phase || 0) + q * 5.2) * q;
          x += Math.cos(a) * seg;
          y += Math.sin(a) * seg;
        }
        if (o.target) {
          const e = pts[N];
          const k = o.pull == null ? 1 : o.pull;
          const dx = (o.target[0] - e[0]) * k;
          const dy = (o.target[1] - e[1]) * k;
          pts.forEach((p, i) => {
            const m = Math.pow(i / N, 1.7);
            p[0] += dx * m;
            p[1] += dy * m;
          });
        }
        const side = o.side || 1;
        const L = [];
        const R = [];
        const U = [];
        const W = (q) => o.w * Math.pow(1 - q, o.afina == null ? 0.8 : o.afina) + o.w * (o.ponta == null ? 0.1 : o.ponta);
        pts.forEach((p, i) => {
          const a = pts[Math.max(0, i - 1)];
          const b = pts[Math.min(N, i + 1)];
          const dx = b[0] - a[0];
          const dy = b[1] - a[1];
          const m = Math.hypot(dx, dy) || 1;
          const nx = -dy / m;
          const ny = dx / m;
          const w = W(i / N);
          L.push([p[0] + nx * w, p[1] + ny * w]);
          R.push([p[0] - nx * w, p[1] - ny * w]);
          U.push([p[0] + nx * w * side * 0.15, p[1] + ny * w * side * 0.15]);
          p.n = [nx, ny];
          p.w = w;
        });
        const smooth = (arr, startM) => {
          let d = startM ? `M ${arr[0][0].toFixed(1)} ${arr[0][1].toFixed(1)}` : `L ${arr[0][0].toFixed(1)} ${arr[0][1].toFixed(1)}`;
          for (let i = 1; i < arr.length - 1; i++) {
            const mx = (arr[i][0] + arr[i + 1][0]) / 2;
            const my = (arr[i][1] + arr[i + 1][1]) / 2;
            d += ` Q ${arr[i][0].toFixed(1)} ${arr[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
          }
          const e = arr[arr.length - 1];
          return d + ` L ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
        };
        const outline = smooth(L, true) + " " + smooth(R.slice().reverse(), false) + " Z";
        body.setAttribute("d", outline);
        raiz.setAttribute("cx", pts[0][0].toFixed(1));
        raiz.setAttribute("cy", pts[0][1].toFixed(1));
        raiz.setAttribute("r", pts[0].w.toFixed(1));
        if (rim) {
          rim.setAttribute("d", outline);
          rim.setAttribute("transform", `translate(${o.rimX == null ? 4 : o.rimX} ${o.rimY == null ? -4 : o.rimY})`);
        }
        const belly = (side > 0 ? L : R).map((b, i) => {
          const k = Math.min(1, i / 4);
          return [U[i][0] + (b[0] - U[i][0]) * k, U[i][1] + (b[1] - U[i][1]) * k];
        });
        under.setAttribute("d", smooth(belly, true) + " " + smooth(U.slice().reverse(), false) + " Z");
        /* fio de luz nas costas */
        const back = (side > 0 ? R : L).slice(1, 12).map((p, i) => [p[0] + (pts[i + 1][0] - p[0]) * 0.28, p[1] + (pts[i + 1][1] - p[1]) * 0.28]);
        hi.setAttribute("d", smooth(back, true));
        hi.setAttribute("stroke-width", Math.max(1.5, o.w * 0.12).toFixed(1));
        suckers.forEach((S) => {
          const p = pts[S.i];
          const off = p.w * 0.58 * side;
          const cx = p[0] + p.n[0] * off;
          const cy = p[1] + p.n[1] * off;
          const r = p.w * 0.3;
          S.a.setAttribute("cx", cx.toFixed(1));
          S.a.setAttribute("cy", cy.toFixed(1));
          S.a.setAttribute("r", r.toFixed(1));
          S.b.setAttribute("cx", cx.toFixed(1));
          S.b.setAttribute("cy", cy.toFixed(1));
          S.b.setAttribute("r", (r * 0.48).toFixed(1));
        });
        return pts;
      },
    };
  }

  /* coral ramificado com pontas redondas */
  function coral(parent, x, y, len, ang, depth, color, seed, tip) {
    const R = rng(seed);
    const g = el("g", { stroke: color, "stroke-linecap": "round", fill: "none" }, parent);
    function rama(px, py, l, a, d) {
      const rr = (a * Math.PI) / 180;
      const qx = px + Math.cos(rr) * l;
      const qy = py + Math.sin(rr) * l;
      el("line", { x1: px, y1: py, x2: qx, y2: qy, "stroke-width": 3 + d * 3.2 }, g);
      if (d === 0) {
        if (tip) el("circle", { cx: qx, cy: qy, r: 6 + R() * 3, fill: tip, stroke: "none" }, g);
        return;
      }
      const n = 2 + (R() < 0.3 ? 1 : 0);
      for (let i = 0; i < n; i++) rama(qx, qy, l * (0.62 + R() * 0.16), a + (i - (n - 1) / 2) * (28 + R() * 16), d - 1);
    }
    rama(x, y, len, ang, depth);
    return g;
  }

  /* bolhas que sobem em laço; render(t) é função pura */
  function bubbles(parent, n, box, seed, cor) {
    const R = rng(seed);
    const itens = [];
    for (let i = 0; i < n; i++) {
      const g = el("g", {}, parent);
      const r = 4 + R() * R() * 20;
      el("circle", { r, fill: cor || "#bff4ff", opacity: 0.32 }, g);
      el("path", { d: `M ${-r * 0.62} ${r * 0.1} A ${r * 0.65} ${r * 0.65} 0 0 1 ${-r * 0.05} ${-r * 0.62}`, fill: "none", stroke: "#fff", "stroke-width": Math.max(1.5, r * 0.2), "stroke-linecap": "round" }, g);
      itens.push({ g, x: box[0] + R() * (box[2] - box[0]), y: R(), v: 70 + R() * 170, p: R() * 6.28 });
    }
    const H = box[3] - box[1];
    return {
      render(t, vy) {
        itens.forEach((B) => {
          const u = (B.y * H + B.v * t * (vy || 1)) % H;
          B.g.setAttribute("transform", `translate(${(B.x + 13 * Math.sin(t * 5 + B.p)).toFixed(1)} ${(box[3] - u).toFixed(1)})`);
        });
      },
    };
  }

  /* cardume de peixinhos chapados */
  function fish(parent, n, cx, cy, spread, cores, seed) {
    const R = rng(seed);
    const itens = [];
    for (let i = 0; i < n; i++) {
      const g = el("g", {}, parent);
      const s = 0.6 + R() * 0.7;
      const c = cores[i % cores.length];
      el("path", { d: "M -18 0 C -8 -11, 12 -11, 24 0 C 12 11, -8 11, -18 0 Z", fill: c, transform: `scale(${s})` }, g);
      el("path", { d: "M -16 0 L -30 -10 L -28 10 Z", fill: c, transform: `scale(${s})` }, g);
      el("circle", { cx: 13 * s, cy: -2 * s, r: 2.4 * s, fill: "#fff" }, g);
      itens.push({ g, x: cx + (R() - 0.5) * spread, y: cy + (R() - 0.5) * spread * 0.4, p: R() * 6.28 });
    }
    return {
      render(t, vx) {
        itens.forEach((F) => F.g.setAttribute("transform", `translate(${(F.x + vx * t + 8 * Math.sin(t * 7 + F.p)).toFixed(1)} ${(F.y + 7 * Math.sin(t * 5 + F.p)).toFixed(1)})`));
      },
    };
  }

  /* água-viva pequena com luz */
  function jelly(parent, svg, id, x, y, s, cor) {
    const g = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, parent);
    el("circle", { r: 120, fill: rad(svg, id, 0, 0, 120, [[0, cor, 0.55], [1, cor, 0]]), style: "mix-blend-mode:screen" }, g);
    const sts = el("g", { stroke: cor, "stroke-width": 5, "stroke-linecap": "round", fill: "none", opacity: 0.8 }, g);
    const tent = [-30, -14, 2, 18, 32].map(() => el("path", {}, sts));
    el("path", { d: "M -44 8 C -46 -46, 46 -46, 44 8 Q 22 18 0 8 Q -22 18 -44 8 Z", fill: cor, opacity: 0.85 }, g);
    pill(g, -10, -22, 26, 7, -12, "#fff", 0.85);
    return {
      g,
      render(t, bx, by) {
        const p = Math.sin(t * 7);
        g.setAttribute("transform", `translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${(s * (1 + p * 0.05)).toFixed(3)} ${(s * (1 - p * 0.05)).toFixed(3)})`);
        tent.forEach((T, i) => {
          const tx = [-30, -14, 2, 18, 32][i];
          T.setAttribute("d", `M ${tx} 8 q ${(14 * Math.sin(t * 6 + i)).toFixed(1)} 30 0 50 q ${(-14 * Math.sin(t * 6 + i + 1)).toFixed(1)} 26 0 44`);
        });
      },
    };
  }

  /* Tremor de câmera que decai depois de cada golpe. amps = amplitude em px por golpe. */
  function shake(hits, amps, t) {
    let x = 0;
    let y = 0;
    let pulse = 0;
    hits.forEach((h, i) => {
      const a = t - h;
      if (a < 0) return;
      const e = Math.exp(-a * 15);
      x += amps[i] * e * Math.sin(a * 92 + i);
      y += amps[i] * 0.8 * e * Math.cos(a * 77 + i * 2);
      pulse += e;
    });
    return { x, y, pulse };
  }

  /* Pacote de impacto: estrela chapada em 3 tons, dois anéis de choque e faíscas em pílula.
     hits = tempos locais; pontos = [[x,y], ...] um por golpe. Chame .render(t) dentro do render da cena. */
  function impacts(parent, hits, pontos, o) {
    o = o || {};
    const cores = o.cores || ["#ff5a1f", "#ffe04a", "#fff"];
    const faisca = o.faiscas || ["#fff", "#ffe04a", "#ff8a12", "#7df0ff", "#ffd3f1"];
    const spike = (n, r0, r1, seed) => {
      const R = rng(seed);
      let d = "";
      for (let i = 0; i < n * 2; i++) {
        const a = (i / (n * 2)) * 6.283;
        const r = i % 2 ? r0 : r1 * (0.7 + R() * 0.5);
        d += `${i ? "L" : "M"} ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)} `;
      }
      return d + "Z";
    };
    const RS = rng(o.seed || 23);
    const itens = hits.map((h, i) => {
      const g = el("g", { opacity: 0 }, parent);
      el("path", { d: spike(13, 54, 190, 100 + i), fill: cores[0] }, g);
      el("path", { d: spike(11, 44, 150, 200 + i), fill: cores[1] }, g);
      el("path", { d: spike(9, 30, 96, 300 + i), fill: cores[2] }, g);
      const r1 = el("circle", { fill: "none", stroke: "#fff", opacity: 0 }, parent);
      const r2 = el("circle", { fill: "none", stroke: cores[1], opacity: 0 }, parent);
      const sp = [];
      for (let k = 0; k < (o.n || 34); k++) {
        const n = el("rect", { x: -16, y: -4.5, width: 32, height: 9, rx: 4.5, fill: faisca[k % faisca.length], opacity: 0 }, parent);
        sp.push({ n, a: RS() * 6.283, v: 500 + RS() * 1050, s: 0.6 + RS() * 1.1, life: 0.22 + RS() * 0.2, g: 500 + RS() * 900 });
      }
      return { h, g, r1, r2, sp, p: pontos[i], i };
    });
    return {
      render(t) {
        itens.forEach((I) => {
          const a = t - I.h;
          const [x, y] = I.p;
          if (a < 0 || a > 0.45) {
            I.g.setAttribute("opacity", 0);
            I.r1.setAttribute("opacity", 0);
            I.r2.setAttribute("opacity", 0);
            I.sp.forEach((S) => S.n.setAttribute("opacity", 0));
            return;
          }
          const k = gsap.parseEase("expo.out")(Math.min(1, a / 0.11));
          I.g.setAttribute("opacity", Math.max(0, 1 - a / 0.15).toFixed(3));
          I.g.setAttribute("transform", `translate(${x} ${y}) rotate(${(I.i * 40 + a * 200).toFixed(1)}) scale(${(0.5 + k * (0.9 + I.i * 0.25)).toFixed(3)})`);
          const q = Math.min(1, a / 0.32);
          const rr = 40 + gsap.parseEase("power3.out")(q) * (520 + I.i * 110);
          [[I.r1, rr, 22, 1], [I.r2, rr * 0.72, 10, 0.9]].forEach(([c, r, w, op]) => {
            c.setAttribute("cx", x);
            c.setAttribute("cy", y);
            c.setAttribute("r", r.toFixed(1));
            c.setAttribute("stroke-width", (w * (1 - q)).toFixed(1));
            c.setAttribute("opacity", (op * (1 - q)).toFixed(3));
          });
          I.sp.forEach((S) => {
            if (a > S.life) { S.n.setAttribute("opacity", 0); return; }
            const p = a / S.life;
            const d = S.v * a * (1 - p * 0.45);
            S.n.setAttribute("opacity", 1);
            S.n.setAttribute("transform", `translate(${(x + Math.cos(S.a) * d).toFixed(1)} ${(y + Math.sin(S.a) * d + S.g * a * a).toFixed(1)}) rotate(${((S.a * 180) / Math.PI).toFixed(1)}) scale(${(S.s * (1 - p * 0.75)).toFixed(3)} ${(S.s * (1 - p * 0.5)).toFixed(3)})`);
          });
        });
      },
    };
  }

  /* ---- atuação: humor e gesto como estados com transição ---- */
  const HUMOR = {
    normal: { lid: 0.12, brow: 0, boca: 0.45, abre: 0, feliz: 0, rubor: 0 },
    dormindo: { lid: 0.99, brow: -3, boca: 0.2, abre: 0, feliz: 0, rubor: 0 },
    sorriso: { lid: 0.1, brow: -4, boca: 0.95, abre: 0, feliz: 0, rubor: 0.4 },
    feliz: { lid: 0.05, brow: -8, boca: 1, abre: 0.3, feliz: 1, rubor: 0.9 },
    orgulho: { lid: 0.2, brow: 6, boca: 0.95, abre: 0, feliz: 0, rubor: 0.3 },
    triste: { lid: 0.34, brow: -16, boca: -0.65, abre: 0, feliz: 0, rubor: 0 },
    chateado: { lid: 0.46, brow: -7, boca: -0.3, abre: 0, feliz: 0, rubor: 0 },
    surpreso: { lid: -0.3, brow: -10, boca: 0, abre: 0.5, feliz: 0, rubor: 0 },
    medo: { lid: -0.34, brow: -22, boca: -0.45, abre: 0.3, feliz: 0, rubor: 0 },
    grito: { lid: -0.32, brow: -24, boca: 0, abre: 1, feliz: 0, rubor: 0 },
    cansado: { lid: 0.62, brow: -12, boca: -0.25, abre: 0, feliz: 0, rubor: 0 },
    bravo: { lid: 0.3, brow: 18, boca: -0.55, abre: 0, feliz: 0, rubor: 0 },
    forcado: { lid: 0.08, brow: -18, boca: 1, abre: 0.08, feliz: 0, rubor: 0.2 },
    timido: { lid: 0.3, brow: -14, boca: 0.2, abre: 0, feliz: 0, rubor: 1 },
    falando: { lid: 0.1, brow: -3, boca: 0.3, abre: 0.4, feliz: 0, rubor: 0 },
    decidido: { lid: 0.26, brow: 10, boca: 0.3, abre: 0, feliz: 0, rubor: 0 },
    alivio: { lid: 0.1, brow: -6, boca: 0.8, abre: 0.1, feliz: 1, rubor: 0.2 },
  };
  /* humor([[t, "normal"], [t2, "medo"]]) devolve T => {lid, brow, boca, abre, feliz, rubor}, com back.out em cada troca */
  function humor(keys, tr, tabela) {
    const D = tr || 0.22;
    const H = tabela || HUMOR;
    const L = {};
    const campos = Object.keys(H[keys[0][1]]);
    campos.forEach((f) => {
      const arr = [[keys[0][0], H[keys[0][1]][f]]];
      for (let i = 1; i < keys.length; i++) {
        arr.push([keys[i][0], H[keys[i - 1][1]][f]]);
        arr.push([keys[i][0] + D, H[keys[i][1]][f], "back.out(2)"]);
      }
      L[f] = lane(arr);
    });
    return (T) => {
      const o = {};
      campos.forEach((f) => (o[f] = L[f](T)));
      return o;
    };
  }
  /* mãos em coordenadas locais, para um corpo de raio perto de 160: e = esquerda, d = direita */
  const GESTO = {
    repouso: { e: [-182, 92], d: [182, 92] },
    ombros: { e: [-236, -80], d: [236, -80] },
    cima: { e: [-170, -290], d: [170, -290] },
    frente: { e: [-46, 92], d: [46, 92] },
    peito: { e: [-34, 26], d: [34, 26] },
    quadril: { e: [-210, 46], d: [210, 46] },
    aberto: { e: [-290, -10], d: [290, -10] },
    acena: { e: [-182, 92], d: [250, -210] },
    aponta: { e: [-182, 92], d: [320, -40] },
    pega: { e: [-182, 92], d: [240, 20] },
    defesa: { e: [-90, -40], d: [90, -40] },
    cabeca: { e: [-92, -150], d: [92, -150] },
  };
  function gestos(keys, tr, tabela) {
    const D = tr || 0.28;
    const G = tabela || GESTO;
    const L = [["e", 0], ["e", 1], ["d", 0], ["d", 1]].map(([m, i]) => {
      const arr = [[keys[0][0], G[keys[0][1]][m][i]]];
      for (let k = 1; k < keys.length; k++) {
        arr.push([keys[k][0], G[keys[k - 1][1]][m][i]]);
        arr.push([keys[k][0] + D, G[keys[k][1]][m][i], "back.out(1.6)"]);
      }
      return lane(arr);
    });
    return (T) => ({ e: [L[0](T), L[1](T)], d: [L[2](T), L[3](T)] });
  }
  /* piscada determinística: 0 a 1, some na pálpebra */
  function piscada(T, seed) {
    const per = 2.7 + ((seed * 7) % 5) * 0.37;
    const q = ((T + seed * 1.3) % per) / 0.14;
    return q < 1 ? Math.sin(q * Math.PI) : 0;
  }

  /* ---- câmera que anda: faixa em laço e distância como função pura ---- */
  /* rolo(parent, comprimento, desenha, horizontal): desenha(grupo, i) é chamado duas vezes; .render(distancia) */
  function rolo(parent, H, desenha, horizontal) {
    const g = el("g", {}, parent);
    [0, 1].forEach((i) => {
      const q = el("g", { transform: horizontal ? `translate(${i * H} 0)` : `translate(0 ${i * H})` }, g);
      desenha(q, i);
    });
    return {
      g,
      render(d) {
        const v = -(((d % H) + H) % H);
        g.setAttribute("transform", horizontal ? `translate(${v.toFixed(1)} 0)` : `translate(0 ${v.toFixed(1)})`);
      },
    };
  }
  /* integra(pistaDeVelocidade, t0, t): distância percorrida, sem depender do quadro anterior */
  function integra(v, t0, t, passo) {
    const h = passo || 1 / 120;
    let d = 0;
    for (let u = t0; u < t; u += h) d += v(u + h / 2) * h;
    return d;
  }

  window.Art = { defsOf, part, eye, limb, arm, coral, bubbles, fish, jelly, shake, impacts, flatten, el, rng, lin, rad, lane, scallops, bush, ticks, blade, glow, star4, stars, pill, leaf, crumb, makeAnt, gaitFeet, PAL, HUMOR, humor, GESTO, gestos, piscada, rolo, integra };
})();
