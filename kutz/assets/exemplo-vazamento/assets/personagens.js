/* O Vazamento: estado do filme, bichinho de vidro, cérebro, humores, gestos e a estrutura de cena.
   Tudo é função do tempo absoluto do filme (T, em segundos), para cada quadro renderizar igual. */
window.Filme = (function () {
  const { el, rng, lin, rad, lane, part, eye, ticks, pill, limb } = Art;
  const fx = (n) => n.toFixed(2);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- ESTADO: o dado único do filme ---------- */
  const HABITOS = [
    { racha: 107.83, solda: 126.1 },
    { racha: 168.0, solda: 180.18 },
    { racha: 199.0, solda: 232.65 },
    { racha: 252.0, solda: 286.34 },
    { racha: 309.0, solda: 345.61 },
    { racha: 373.0, solda: 395.4 },
    { racha: 431.0, solda: 442.33 },
  ];
  const lNivel = lane([[0, 1], [34, 0.96, "none"], [78, 0.94, "none"], [107.83, 0.94], [111, 0.8, "power2.out"], [168, 0.8], [171, 0.68, "power2.out"], [199, 0.68], [202, 0.56, "power2.out"], [252, 0.56], [255, 0.45, "power2.out"], [309, 0.45], [312, 0.34, "power2.out"], [373, 0.34], [376, 0.24, "power2.out"], [431, 0.24], [434, 0.12, "power2.out"], [488.42, 0.12], [497, 0.46, "power1.inOut"], [506, 0.58, "none"], [521, 0.92, "power1.inOut"]]);
  const lAberta = HABITOS.map((h, i) => lane(i === 0 ? [[0, 0], [1.2, 0], [2.2, 0.4, "power2.out"], [h.racha, 0.4], [h.racha + 0.4, 1, "expo.out"]] : [[h.racha, 0], [h.racha + 0.4, 1, "expo.out"]]));
  const lSolda = HABITOS.map((h) => lane([[h.solda, 0], [h.solda + 0.9, 1, "power2.inOut"]]));
  function estado(T) {
    return { nivel: lNivel(T), abertas: lAberta.map((f) => f(T)), soldas: lSolda.map((f) => f(T)) };
  }

  /* ---------- PALETAS ---------- */
  const OURO = { l1: "#ffe14a", l2: "#ffb01f", l3: "#f0701a", brilho: "#fff6b0", luz: "#ff8a12", quente: "#d0157a" };
  const LIQ = {
    ouro: OURO,
    rosa: { l1: "#ff9ad6", l2: "#ff4fb0", l3: "#c2185b", brilho: "#ffe3f4", luz: "#ff4fb0" },
    verde: { l1: "#b8ff5a", l2: "#3fd46b", l3: "#0c7666", brilho: "#eaffc4", luz: "#3fd46b" },
    azul: { l1: "#7df0ff", l2: "#2f9dff", l3: "#3a2fe0", brilho: "#e0fbff", luz: "#2f9dff" },
    roxo: { l1: "#d0a0ff", l2: "#8a4dff", l3: "#5a12c0", brilho: "#f0e0ff", luz: "#8a4dff" },
    cinza: { l1: "#c9b8ff", l2: "#7a6ad0", l3: "#3a2f90", brilho: "#ece6ff", luz: "#7a6ad0" },
  };
  const VIDRO = {
    borda: "#c8f7ff", rim: "#ffffff", i1: "#3a55d8", i2: "#1c2a86", membro: "#2f6fe0", membroHi: "#9af0ff", longe: "#1c3aa8", mao: "#5fa8ff",
    socket: "#0d0a52", anel: "#7df0ff", lid: "#2f6fe0", brow: "#0d0a52", boca: "#0d0a52", lingua: "#ff5a8f", rubor: "#ff5ab0", rolha1: "#f4bc6c", rolha2: "#b4622a", rolhaRim: "#ffe6b4", rolhaPonto: "#7a3a12",
  };

  const FORMAS = {
    redondo: { d: "M -44 -176 C -44 -158, -54 -146, -74 -134 C -132 -100, -164 -52, -164 8 C -164 96, -92 164, 0 164 C 92 164, 164 96, 164 8 C 164 -52, 132 -100, 74 -134 C 54 -146, 44 -158, 44 -176 Z", topo: -176, fundo: 164, ombro: [-140, -34], quadril: [-64, 150], olhos: [[-44, -42, 37], [54, -46, 30]], boca: [6, 20], rolha: 1, cheio: -128 },
    alto: { d: "M -40 -252 C -40 -212, -52 -192, -84 -162 C -104 -142, -112 -118, -112 -92 L -112 120 C -112 148, -92 164, -64 164 L 64 164 C 92 164, 112 148, 112 120 L 112 -92 C 112 -118, 104 -142, 84 -162 C 52 -192, 40 -212, 40 -252 Z", topo: -252, fundo: 164, ombro: [-102, -60], quadril: [-50, 150], olhos: [[-34, -78, 31], [40, -82, 26]], boca: [4, -26], rolha: 0.92, cheio: -170 },
    largo: { d: "M -110 -132 C -110 -116, -124 -108, -140 -92 C -160 -70, -170 -40, -170 -6 L -170 110 C -170 144, -146 164, -112 164 L 112 164 C 146 164, 170 144, 170 110 L 170 -6 C 170 -40, 160 -70, 140 -92 C 124 -108, 110 -116, 110 -132 Z", topo: -132, fundo: 164, ombro: [-160, -26], quadril: [-84, 152], olhos: [[-60, -30, 36], [64, -32, 30]], boca: [4, 34], rolha: 2.5, cheio: -92 },
  };

  /* as sete rachaduras, em lugares fixos do bojo */
  const RACHAS = [[-104, 70, 30], [70, 100, -60], [-28, 128, -100], [122, 40, 200], [-138, 6, 20], [34, 70, 150], [-70, 118, -30]];
  function caminhoRacha(x, y, ang, seed) {
    const R = rng(seed);
    let d = `M ${x} ${y}`;
    let a = (ang * Math.PI) / 180;
    let px = x;
    let py = y;
    const nos = [];
    for (let i = 0; i < 6; i++) {
      a += (i % 2 ? -1 : 1) * (0.5 + R() * 0.5);
      const l = 13 + R() * 11;
      px += Math.cos(a) * l;
      py += Math.sin(a) * l;
      d += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
      nos.push([px, py]);
    }
    const b = nos[2];
    return { d, ramo: `M ${b[0].toFixed(1)} ${b[1].toFixed(1)} l ${(Math.cos(a + 1.4) * 22).toFixed(1)} ${(Math.sin(a + 1.4) * 22).toFixed(1)}` };
  }

  /* ---------- HUMORES E GESTOS ---------- */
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
  function humor(keys, tr) {
    const D = tr || 0.22;
    const L = {};
    Object.keys(HUMOR.normal).forEach((f) => {
      const arr = [[keys[0][0], HUMOR[keys[0][1]][f]]];
      for (let i = 1; i < keys.length; i++) {
        arr.push([keys[i][0], HUMOR[keys[i - 1][1]][f]]);
        arr.push([keys[i][0] + D, HUMOR[keys[i][1]][f], "back.out(2)"]);
      }
      L[f] = lane(arr);
    });
    return (T) => ({ lid: L.lid(T), brow: L.brow(T), boca: L.boca(T), abre: L.abre(T), feliz: L.feliz(T), rubor: L.rubor(T) });
  }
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
  function gestos(keys, tr) {
    const D = tr || 0.28;
    const fs = [["e", 0], ["e", 1], ["d", 0], ["d", 1]];
    const L = fs.map(([m, i]) => {
      const arr = [[keys[0][0], GESTO[keys[0][1]][m][i]]];
      for (let k = 1; k < keys.length; k++) {
        arr.push([keys[k][0], GESTO[keys[k - 1][1]][m][i]]);
        arr.push([keys[k][0] + D, GESTO[keys[k][1]][m][i], "back.out(1.6)"]);
      }
      return lane(arr);
    });
    return (T) => ({ e: [L[0](T), L[1](T)], d: [L[2](T), L[3](T)] });
  }
  function piscada(T, seed) {
    const per = 2.7 + ((seed * 7) % 5) * 0.37;
    const q = ((T + seed * 1.3) % per) / 0.14;
    return q < 1 ? Math.sin(q * Math.PI) : 0;
  }

  /* ---------- BICHINHO DE VIDRO ----------
     pose({T, x, y, s, rot, sx, sy, flip, look, lid, brow, boca, abre, feliz, rubor, mao:{e,d}, maoCena:{e,d},
           chao, passo, passada, rolha, balanco, estado, semPiscar, sombraCor}) */
  let semente = 1;
  function vidro(parent, svg, id, opts) {
    const O = opts || {};
    const P = Object.assign({}, VIDRO, O.pal || {});
    const L = LIQ[O.liq || "ouro"];
    const F = FORMAS[O.forma || "redondo"];
    const heroi = O.heroi !== false && !O.liq && !O.forma;
    const simples = !!O.simples;
    const seed = semente++;
    const root = el("g", { id }, parent);
    const sombra = el("ellipse", { fill: "#0a0238", opacity: 0 }, root);

    const luzG = O.luz ? el("circle", { r: 420, fill: rad(O.luz, id + "-lz", 0, 0, 420, [[0, L.luz, 0.5], [0.4, L.quente || L.luz, 0.2], [1, L.quente || L.luz, 0]]) }, O.luz) : null;

    function mkPerna() {
      const m = limb(root, { color: P.longe, hi: P.membro, w1: 30, w2: 25 });
      const pe = el("g", {}, root);
      el("ellipse", { rx: 42, ry: 20, cy: -4, fill: P.membro }, pe);
      el("ellipse", { rx: 42, ry: 9, cy: 7, fill: P.longe }, pe);
      pill(pe, -8, -13, 30, 6, 0, P.membroHi, 0.8);
      return { m, pe };
    }
    const pernaE = mkPerna();
    const pernaD = mkPerna();

    const tBody = el("g", {}, root);
    const casco = part(tBody, svg, id + "-c", F.d, { fill: P.borda, rim: P.rim, rimX: 4, rimY: -4 });
    const D = casco.detalhe;
    const K = "scale(0.93 0.955)";
    el("path", { d: F.d, transform: K, fill: lin(svg, id + "-in", 0, F.topo, 0, F.fundo, [[0, P.i1, 0.9], [1, P.i2, 0.92]]) }, D);
    const cl = el("clipPath", { id: id + "-lq" }, Art.defsOf(svg));
    el("path", { d: F.d, transform: K }, cl);
    const qg = el("g", { "clip-path": `url(#${id}-lq)` }, D);
    const liq = el("g", {}, qg);
    const cor = lin(svg, id + "-lg", 0, F.cheio, 0, F.fundo, [[0, L.l1], [0.52, L.l2], [1, L.l3]]);
    const corpoL = el("path", { fill: cor }, liq);
    const banda = el("path", { fill: "none", stroke: L.l1, "stroke-width": 20, opacity: 0.8 }, liq);
    const face = el("path", { fill: "none", stroke: L.brilho, "stroke-width": 7, "stroke-linecap": "round" }, liq);
    const nB = simples ? 3 : 8;
    const RB = rng(seed + 40);
    const bolhas = [];
    for (let i = 0; i < nB; i++) {
      const c = el("circle", { r: 3 + RB() * 7, fill: L.brilho, opacity: 0.7 }, liq);
      bolhas.push({ c, x: -120 + RB() * 240, v: 0.08 + RB() * 0.12, ph: RB(), d: RB() * 6 });
    }
    /* volume do vidro: sombra embaixo, reflexo de lado */
    el("path", { d: "M -170 40 C -120 170, 120 170, 170 40 L 190 220 L -190 220 Z", fill: L.l3, opacity: 0.55 }, qg);

    /* rachaduras */
    const rachas = [];
    if (heroi) {
      const gr = el("g", { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, D);
      RACHAS.forEach((r, i) => {
        const c = caminhoRacha(r[0], r[1], r[2], 90 + i * 7);
        const d = c.d + " " + c.ramo;
        const fundoR = el("path", { d, stroke: "#0d0a52", "stroke-width": 7, pathLength: 1 }, gr);
        const clara = el("path", { d, stroke: "#e6fbff", "stroke-width": 2.2, pathLength: 1, transform: "translate(3 -2)" }, gr);
        const baseO = el("path", { d, stroke: "#8a3a08", "stroke-width": 11, pathLength: 1 }, gr);
        const ouro = el("path", { d, stroke: "#ffe14a", "stroke-width": 7, pathLength: 1 }, gr);
        const fio = el("path", { d, stroke: "#fffbe0", "stroke-width": 2.6, pathLength: 1 }, gr);
        rachas.push({ fundoR, clara, baseO, ouro, fio, x: r[0], y: r[1] });
      });
    }

    /* brilhos do vidro */
    if (!simples) {
      el("path", { d: "M -130 -60 C -146 -16, -146 40, -124 84", fill: "none", stroke: "#ffffff", "stroke-width": 11, "stroke-linecap": "round", opacity: 0.55 }, D);
      el("path", { d: "M -100 -108 C -112 -98, -122 -88, -130 -76", fill: "none", stroke: "#ffffff", "stroke-width": 9, "stroke-linecap": "round", opacity: 0.8 }, D);
      el("path", { d: "M 112 94 C 128 74, 138 52, 142 30", fill: "none", stroke: "#e0fbff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0.5 }, D);
      ticks(D, 10, [-110, 110, 110, 150], { color: P.borda, len: 6, width: 2.4, opacity: 0.4, angle: 10 }, seed);
    }

    /* rolha */
    const rolha = el("g", { transform: `translate(0 ${F.topo + 176}) scale(${F.rolha} 1)` }, tBody);
    const rolhaIn = el("g", {}, rolha);
    const dR = "M -36 -176 C -38 -204, -44 -226, -42 -242 C -30 -256, 30 -256, 42 -242 C 44 -226, 38 -204, 36 -176 Z";
    el("path", { d: dR, fill: P.rolhaRim, transform: "translate(3 -4)" }, rolhaIn);
    el("path", { d: dR, fill: lin(svg, id + "-ro", 0, -250, 0, -176, [[0, P.rolha1], [1, P.rolha2]]) }, rolhaIn);
    if (!simples) [[-16, -222], [10, -232], [18, -206], [-8, -198], [-24, -204], [24, -224]].forEach((q) => el("circle", { cx: q[0], cy: q[1], r: 3, fill: P.rolhaPonto, opacity: 0.8 }, rolhaIn));
    el("rect", { x: -54, y: -190, width: 108, height: 22, rx: 11, fill: "#ecfcff" }, rolha);
    el("rect", { x: -54, y: -180, width: 108, height: 12, rx: 6, fill: P.borda }, rolha);

    /* rosto */
    const rosto = el("g", {}, tBody);
    const rub = el("g", { fill: P.rubor, opacity: 0 }, rosto);
    el("ellipse", { cx: F.olhos[0][0] - 14, cy: F.olhos[0][1] + 62, rx: 28, ry: 15 }, rub);
    el("ellipse", { cx: F.olhos[1][0] + 16, cy: F.olhos[1][1] + 62, rx: 22, ry: 13 }, rub);
    const opcE = { ring: P.anel, socket: P.socket, lid: P.lid, brow: P.brow, bloom: "#ffffff", bloomOp: 0.1 };
    const olhoA = eye(rosto, svg, id + "-oa", F.olhos[0][0], F.olhos[0][1], F.olhos[0][2], opcE);
    const olhoB = eye(rosto, svg, id + "-ob", F.olhos[1][0], F.olhos[1][1], F.olhos[1][2], opcE);
    const felizG = el("g", { fill: "none", stroke: P.brow, "stroke-width": 11, "stroke-linecap": "round", opacity: 0 }, rosto);
    el("path", { d: `M ${F.olhos[0][0] - 30} ${F.olhos[0][1] + 8} Q ${F.olhos[0][0]} ${F.olhos[0][1] - 34} ${F.olhos[0][0] + 30} ${F.olhos[0][1] + 8}` }, felizG);
    el("path", { d: `M ${F.olhos[1][0] - 24} ${F.olhos[1][1] + 8} Q ${F.olhos[1][0]} ${F.olhos[1][1] - 28} ${F.olhos[1][0] + 24} ${F.olhos[1][1] + 8}` }, felizG);
    const bocaAb = el("ellipse", { fill: P.boca, opacity: 0 }, rosto);
    const lingua = el("ellipse", { fill: P.lingua, opacity: 0 }, rosto);
    const bocaL = el("path", { fill: "none", stroke: P.boca, "stroke-width": 9, "stroke-linecap": "round" }, rosto);
    const slot = el("g", {}, tBody); /* acessórios por cima do rosto: óculos, chapéu */

    /* braços por cima do corpo */
    function mkBraco() {
      const m = limb(root, { color: P.membro, hi: P.membroHi, w1: 24, w2: 20 });
      const mao = el("g", {}, root);
      el("circle", { r: 21, fill: P.mao }, mao);
      el("ellipse", { cx: 13, cy: -14, rx: 9, ry: 7, fill: P.mao }, mao);
      el("circle", { cx: -5, cy: -6, r: 5, fill: "#d8f6ff", opacity: 0.8 }, mao);
      return { m, mao };
    }
    const bracoE = mkBraco();
    const bracoD = mkBraco();

    /* gotas que caem das rachaduras abertas, em coordenadas de cena */
    const gotasG = el("g", {}, root);
    const gotas = rachas.map(() => {
      const g = el("g", { opacity: 0 }, gotasG);
      el("path", { d: "M 0 -24 C 8 -8, 15 0, 15 9 C 15 18, 8 24, 0 24 C -8 24, -15 18, -15 9 C -15 0, -8 -8, 0 -24 Z", fill: L.l1 }, g);
      el("ellipse", { cx: -5, cy: 8, rx: 3.5, ry: 6, fill: L.brilho }, g);
      return g;
    });

    function membro(M, a, b, l1, l2, dobra, w, w1, w2, hiw) {
      M.set(a, b, l1, l2, dobra);
      const ch = M.g.children;
      ch[0].setAttribute("stroke-width", fx(w2 * w));
      ch[1].setAttribute("stroke-width", fx(w1 * w));
      ch[2].setAttribute("stroke-width", fx(Math.max(2, hiw * w)));
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d, (l1 + l2) * 0.998) / d;
      return [a[0] + dx * k, a[1] + dy * k];
    }

    const api = {
      root,
      slot,
      rolhaIn,
      forma: F,
      /* distância do centro do corpo até o chão */
      ALT: 256,
      point(p, lx, ly) {
        const r = ((p.rot || 0) * Math.PI) / 180;
        const fl = p.flip || 1;
        const sx = lx * fl * p.s * (p.sx == null ? 1 : p.sx);
        const sy = ly * p.s * (p.sy == null ? 1 : p.sy);
        return [p.x + sx * Math.cos(r) - sy * Math.sin(r), p.y + sx * Math.sin(r) + sy * Math.cos(r)];
      },
      pose(p) {
        const T = p.T;
        const fl = p.flip || 1;
        const resp = p.semResp ? 0 : Math.sin(T * 2.3 + seed) * 0.012;
        const q = Object.assign({}, p, { sx: (p.sx == null ? 1 : p.sx) * (1 - resp), sy: (p.sy == null ? 1 : p.sy) * (1 + resp) });
        const s = p.s;
        tBody.setAttribute("transform", `translate(${fx(p.x)} ${fx(p.y)}) rotate(${fx(p.rot || 0)}) scale(${(fl * s * q.sx).toFixed(4)} ${(s * q.sy).toFixed(4)})`);

        /* líquido: fica na horizontal mesmo com o corpo inclinado */
        const E = p.estado || (heroi ? estado(T) : { nivel: O.nivel == null ? 0.82 : O.nivel, abertas: [], soldas: [] });
        const yTop = F.fundo - E.nivel * (F.fundo - F.cheio);
        const bal = p.balanco || 0;
        liq.setAttribute("transform", `rotate(${fx(-(p.rot || 0) * fl * 0.9 + bal + 1.6 * Math.sin(T * 2.1 + seed))})`);
        let onda = "";
        for (let x = -240; x <= 240; x += 24) {
          const y = yTop + 4.5 * Math.sin(x * 0.028 + T * 3.1 + seed) + 3 * Math.sin(x * 0.051 - T * 2.2);
          onda += `${x === -240 ? "M" : "L"} ${x} ${y.toFixed(1)} `;
        }
        corpoL.setAttribute("d", onda + "L 240 300 L -240 300 Z");
        banda.setAttribute("d", onda);
        banda.setAttribute("transform", "translate(0 11)");
        face.setAttribute("d", onda);
        bolhas.forEach((B) => {
          const u = (T * B.v + B.ph) % 1;
          const yy = F.fundo - 14 - u * (F.fundo - 14 - yTop);
          B.c.setAttribute("cx", fx(B.x + 7 * Math.sin(T * 2 + B.d)));
          B.c.setAttribute("cy", fx(yy));
          B.c.setAttribute("opacity", yy < yTop + 8 ? 0 : 0.7);
        });

        /* rachaduras e solda */
        rachas.forEach((C, i) => {
          const a = E.abertas[i] || 0;
          const o = E.soldas[i] || 0;
          const dash = (v) => `${v.toFixed(3)} 1.2`;
          C.fundoR.setAttribute("stroke-dasharray", dash(a));
          C.clara.setAttribute("stroke-dasharray", dash(a));
          C.baseO.setAttribute("stroke-dasharray", dash(o));
          C.ouro.setAttribute("stroke-dasharray", dash(o));
          C.fio.setAttribute("stroke-dasharray", dash(o));
          const vis = a > 0.001 ? 1 : 0;
          C.fundoR.setAttribute("opacity", vis);
          C.clara.setAttribute("opacity", vis * 0.9);
          C.baseO.setAttribute("opacity", o > 0.001 ? 1 : 0);
          C.ouro.setAttribute("opacity", o > 0.001 ? 1 : 0);
          C.fio.setAttribute("opacity", o > 0.001 ? 1 : 0);
          /* a gota cai enquanto a rachada está aberta, sem solda e abaixo do nível */
          const G = gotas[i];
          const per = i === 0 && a < 0.6 ? 3.6 : 1.5 + i * 0.13;
          const off = i === 0 && a < 0.6 ? -3.8 : i * 0.37;
          const u = (((T + off) % per) + per) % per;
          const form = 0.9 < per * 0.5 ? 0.9 : per * 0.5;
          const pode = !p.semGotas && a > 0.3 && o < 0.05 && C.y > yTop - 10;
          if (!pode) { G.setAttribute("opacity", 0); return; }
          const pt = api.point(q, C.x, C.y);
          let yy = pt[1];
          let es = (u / form) * s;
          if (u > form) {
            const dt = u - form;
            yy += 0.5 * 1500 * dt * dt;
            es = s;
          }
          if (p.chao != null && yy > p.chao) { G.setAttribute("opacity", 0); return; }
          G.setAttribute("opacity", yy > 1160 ? 0 : 1);
          G.setAttribute("transform", `translate(${fx(pt[0])} ${fx(yy)}) scale(${es.toFixed(3)})`);
        });

        /* rosto */
        const lk = p.look || [0.2, 0];
        const pi = p.semPiscar ? 0 : piscada(T, seed);
        const base = p.lid == null ? 0.12 : p.lid;
        const lid = base + (1 - base) * pi;
        const br = p.brow || 0;
        olhoA.set(lk[0], lk[1], lid, br);
        olhoB.set(lk[0], lk[1], lid, -br);
        const fe = p.feliz || 0;
        olhoA.g.setAttribute("opacity", fe > 0.5 ? 0 : 1);
        olhoB.g.setAttribute("opacity", fe > 0.5 ? 0 : 1);
        felizG.setAttribute("opacity", fe > 0.5 ? 1 : 0);
        rub.setAttribute("opacity", ((p.rubor || 0) * 0.6).toFixed(2));
        const bx = F.boca[0];
        const by = F.boca[1];
        const cur = p.boca == null ? 0.45 : p.boca;
        const ab = p.abre || 0;
        bocaL.setAttribute("d", `M ${bx - 30 + ab * 8} ${by} Q ${bx} ${fx(by + cur * 30)} ${bx + 30 - ab * 8} ${by}`);
        bocaL.setAttribute("opacity", ab > 0.2 ? 0 : 1);
        bocaAb.setAttribute("opacity", ab > 0.05 ? 1 : 0);
        bocaAb.setAttribute("cx", bx);
        bocaAb.setAttribute("cy", fx(by + 4 + ab * 16));
        bocaAb.setAttribute("rx", fx(12 + ab * 22));
        bocaAb.setAttribute("ry", fx(Math.max(0.1, 6 + ab * 28)));
        lingua.setAttribute("opacity", ab > 0.3 ? 1 : 0);
        lingua.setAttribute("cx", bx);
        lingua.setAttribute("cy", fx(by + 8 + ab * 28));
        lingua.setAttribute("rx", fx(6 + ab * 13));
        lingua.setAttribute("ry", fx(3 + ab * 11));

        /* rolha: pode pular */
        if (p.rolha != null) rolhaIn.setAttribute("transform", `translate(0 ${fx(-p.rolha)}) rotate(${fx(p.rolha * 0.3)} 0 -210)`);

        /* pernas: no chão, com passo ou penduradas */
        const hE = api.point(q, F.quadril[0], F.quadril[1]);
        const hD = api.point(q, -F.quadril[0], F.quadril[1]);
        const ch = p.chao;
        const sep = 62 * s * fl;
        let fE;
        let fD;
        if (ch != null) {
          const ph = p.passo || 0;
          const pa = (p.passada == null ? (p.passo != null ? 44 : 0) : p.passada) * s;
          const lE = Math.max(0, Math.cos(ph)) * 34 * s * (p.passo != null ? 1 : 0);
          const lD = Math.max(0, -Math.cos(ph)) * 34 * s * (p.passo != null ? 1 : 0);
          fE = [p.x - sep + Math.sin(ph) * pa * fl, ch - lE];
          fD = [p.x + sep - Math.sin(ph) * pa * fl, ch - lD];
        } else {
          const b = Math.sin(T * 5 + seed) * 8 * s;
          fE = [hE[0] - 8 * s + b, hE[1] + 118 * s];
          fD = [hD[0] + 8 * s - b, hD[1] + 118 * s];
        }
        if (p.pes) {
          fE = p.pes[0];
          fD = p.pes[1];
        }
        const pernaL = 64 * s;
        const eE = membro(pernaE.m, hE, fE, pernaL, pernaL, -fl, s, 30, 25, 5);
        const eD = membro(pernaD.m, hD, fD, pernaL, pernaL, fl, s, 30, 25, 5);
        pernaE.pe.setAttribute("transform", `translate(${fx(eE[0])} ${fx(eE[1] - 4 * s)}) scale(${fx(s * fl)} ${fx(s)})`);
        pernaD.pe.setAttribute("transform", `translate(${fx(eD[0])} ${fx(eD[1] - 4 * s)}) scale(${fx(s * fl)} ${fx(s)})`);

        /* braços */
        const gs = p.mao || GESTO.repouso;
        const vai = Math.sin(T * 2.3 + seed) * 5;
        const oE = api.point(q, F.ombro[0], F.ombro[1]);
        const oD = api.point(q, -F.ombro[0], F.ombro[1]);
        const aE = p.maoCena && p.maoCena.e ? p.maoCena.e : api.point(q, gs.e[0], gs.e[1] + vai);
        const aD = p.maoCena && p.maoCena.d ? p.maoCena.d : api.point(q, gs.d[0], gs.d[1] - vai);
        const bl = 96 * s;
        const mE = membro(bracoE.m, oE, aE, bl, bl, fl, s, 24, 20, 5);
        const mD = membro(bracoD.m, oD, aD, bl, bl, -fl, s, 24, 20, 5);
        bracoE.mao.setAttribute("transform", `translate(${fx(mE[0])} ${fx(mE[1])}) scale(${fx(-s * fl)} ${fx(s)})`);
        bracoD.mao.setAttribute("transform", `translate(${fx(mD[0])} ${fx(mD[1])}) scale(${fx(s * fl)} ${fx(s)})`);
        api.maoE = mE;
        api.maoD = mD;

        if (ch != null && p.sombra !== false) {
          sombra.setAttribute("cx", fx(p.x));
          sombra.setAttribute("cy", fx(ch + 12 * s));
          sombra.setAttribute("rx", fx(170 * s));
          sombra.setAttribute("ry", fx(20 * s));
          sombra.setAttribute("opacity", 0.7);
          if (p.sombraCor) sombra.setAttribute("fill", p.sombraCor);
        } else sombra.setAttribute("opacity", 0);

        if (luzG) {
          luzG.setAttribute("transform", `translate(${fx(p.x)} ${fx(p.y + 30 * s)}) scale(${(s * (0.45 + E.nivel * 0.55) * (1 + 0.03 * Math.sin(T * 5))).toFixed(3)})`);
          luzG.setAttribute("opacity", p.semLuz ? 0 : (0.35 + 0.65 * E.nivel).toFixed(2));
        }
      },
    };
    return api;
  }

  /* ---------- CÉREBRO DE ÓCULOS ---------- */
  function cerebro(parent, svg, id) {
    const seed = semente++;
    const root = el("g", { id }, parent);
    const pE = limb(root, { color: "#7a1250", w1: 16, w2: 13 });
    const pD = limb(root, { color: "#7a1250", w1: 16, w2: 13 });
    const pes = [el("ellipse", { rx: 24, ry: 11, fill: "#7a1250" }, root), el("ellipse", { rx: 24, ry: 11, fill: "#7a1250" }, root)];
    const t = el("g", {}, root);
    const lobos = [[-92, -28, 66], [-54, -86, 66], [14, -104, 72], [78, -74, 64], [104, -10, 60], [66, 42, 62], [-8, 56, 66], [-78, 36, 62], [0, -18, 96]];
    const rim = el("g", { fill: "#ffe3f4", transform: "translate(4 -5)" }, t);
    lobos.forEach((l) => el("circle", { cx: l[0], cy: l[1], r: l[2] }, rim));
    const cor = lin(svg, id + "-cg", 0, -170, 0, 110, [[0, "#ff9ad6"], [0.55, "#ff4fb0"], [1, "#c2185b"]]);
    const corpo = el("g", { fill: cor }, t);
    lobos.forEach((l) => el("circle", { cx: l[0], cy: l[1], r: l[2] }, corpo));
    const dobras = el("g", { fill: "none", stroke: "#a30e5e", "stroke-width": 9, "stroke-linecap": "round" }, t);
    ["M -120 -40 C -90 -70, -70 -40, -48 -66", "M -34 -128 C -20 -100, 10 -120, 30 -96", "M 62 -112 C 60 -84, 90 -84, 96 -56", "M -118 34 C -92 22, -74 44, -52 28", "M 52 70 C 62 50, 92 58, 110 34"].forEach((d) => el("path", { d }, dobras));
    pill(t, -36, -142, 50, 11, -14, "#fff0f9", 0.9);
    pill(t, 70, -120, 18, 8, 24, "#fff0f9", 0.8);
    const op = { ring: "#7df0ff", socket: "#0d0a52", lid: "#c2185b", brow: "#5a0a3e", bloom: "#ffffff", bloomOp: 0.06 };
    const a = eye(t, svg, id + "-a", -40, -26, 33, op);
    const b = eye(t, svg, id + "-b", 44, -30, 28, op);
    const oc = el("g", { fill: "none", stroke: "#0d0a52", "stroke-width": 9 }, t);
    el("circle", { cx: -40, cy: -26, r: 42 }, oc);
    el("circle", { cx: 44, cy: -30, r: 36 }, oc);
    el("path", { d: "M 2 -30 Q 6 -38 9 -32" }, oc);
    const boca = el("path", { fill: "none", stroke: "#5a0a3e", "stroke-width": 8, "stroke-linecap": "round" }, t);
    const bE = limb(root, { color: "#a30e5e", hi: "#ff9ad6", w1: 16, w2: 14 });
    const bD = limb(root, { color: "#a30e5e", hi: "#ff9ad6", w1: 16, w2: 14 });
    const mE = el("circle", { r: 14, fill: "#ff9ad6" }, root);
    const mD = el("circle", { r: 14, fill: "#ff9ad6" }, root);
    const api = {
      root,
      point(p, lx, ly) {
        const r = ((p.rot || 0) * Math.PI) / 180;
        return [p.x + p.s * (lx * Math.cos(r) - ly * Math.sin(r)), p.y + p.s * (lx * Math.sin(r) + ly * Math.cos(r))];
      },
      /* pose({T,x,y,s,rot,look,lid,brow,boca,maoE,maoD,chao}): mãos em coordenadas locais */
      pose(p) {
        const s = p.s;
        const T = p.T;
        const flut = Math.sin(T * 2.4 + seed) * 4;
        const q = Object.assign({}, p, { y: p.y + flut });
        t.setAttribute("transform", `translate(${fx(q.x)} ${fx(q.y)}) rotate(${fx(p.rot || 0)}) scale(${fx(s)})`);
        const lk = p.look || [0.2, 0];
        const lid = (p.lid == null ? 0.14 : p.lid) + (1 - (p.lid == null ? 0.14 : p.lid)) * piscada(T, seed);
        a.set(lk[0], lk[1], lid, p.brow || 0);
        b.set(lk[0], lk[1], lid, -(p.brow || 0));
        const cu = p.boca == null ? 0.2 : p.boca;
        boca.setAttribute("d", `M -22 34 Q 2 ${fx(34 + cu * 24)} 26 32`);
        const oe = api.point(q, -112, 30);
        const od = api.point(q, 118, 26);
        const me = api.point(q, (p.maoE || [-170, 84])[0], (p.maoE || [-170, 84])[1]);
        const md = api.point(q, (p.maoD || [176, 80])[0], (p.maoD || [176, 80])[1]);
        bE.set(oe, me, 66 * s, 66 * s, 1);
        bD.set(od, md, 66 * s, 66 * s, -1);
        [bE, bD].forEach((B) => {
          B.g.children[0].setAttribute("stroke-width", fx(14 * s));
          B.g.children[1].setAttribute("stroke-width", fx(16 * s));
          B.g.children[2].setAttribute("stroke-width", fx(Math.max(2, 3 * s)));
        });
        mE.setAttribute("transform", `translate(${fx(me[0])} ${fx(me[1])}) scale(${fx(s)})`);
        mD.setAttribute("transform", `translate(${fx(md[0])} ${fx(md[1])}) scale(${fx(s)})`);
        api.maoCenaE = me;
        api.maoCenaD = md;
        const cf = p.chao == null ? q.y + 170 * s : p.chao;
        const qE = api.point(q, -46, 92);
        const qD = api.point(q, 46, 92);
        const fE = [q.x - 56 * s, cf];
        const fD = [q.x + 56 * s, cf];
        pE.set(qE, fE, 50 * s, 50 * s, -1);
        pD.set(qD, fD, 50 * s, 50 * s, 1);
        [pE, pD].forEach((B) => {
          B.g.children[0].setAttribute("stroke-width", fx(13 * s));
          B.g.children[1].setAttribute("stroke-width", fx(16 * s));
        });
        pes[0].setAttribute("transform", `translate(${fx(fE[0])} ${fx(fE[1])}) scale(${fx(s)})`);
        pes[1].setAttribute("transform", `translate(${fx(fD[0])} ${fx(fD[1])}) scale(${fx(s)})`);
      },
    };
    return api;
  }

  /* ---------- ESTRUTURA DE CENA ---------- */
  function mkTrilha(spec, T0) {
    const o = {};
    Object.keys(spec).forEach((k) => {
      const v = spec[k];
      o[k] = Array.isArray(v) && Array.isArray(v[0]) ? lane(v) : typeof v === "function" ? v : () => v;
    });
    return o;
  }

  function cena(cfg) {
    const { id, ini, fim } = cfg;
    const DUR = +(fim - ini).toFixed(3);
    const $ = (s) => document.getElementById(id + "-" + s);
    const bg = $("bg");
    const lz = $("lz");
    const fg = $("fg");
    const camadas = [];
    const anims = [];
    let zoom = lane([[ini, 1], [fim, 1.05, "power1.inOut"]]);
    let panX = () => 0;
    let panY = () => 0;
    let hits = [];
    let amps = [];
    let CX = 960;
    let CY = 620;
    const toLane = (v) => (Array.isArray(v) ? lane(v) : typeof v === "function" ? v : () => v);

    const c = {
      id,
      ini,
      fim,
      DUR,
      bg,
      lz,
      fg,
      /* camada com paralaxe: k é o quanto ela acompanha a câmera */
      camada(parent, k, opcoes) {
        const g = el("g", opcoes || {}, parent);
        camadas.push({ g, k });
        return g;
      },
      camera(o) {
        if (o.z) zoom = toLane(o.z);
        if (o.x) panX = toLane(o.x);
        if (o.y) panY = toLane(o.y);
        if (o.cx != null) CX = o.cx;
        if (o.cy != null) CY = o.cy;
      },
      treme(h, a) {
        hits = h;
        amps = a;
      },
      /* trilha: g recebe x, y, s, r, o, sx, sy, cada um valor, pista ou função */
      trilha(g, spec) {
        const t = mkTrilha(spec);
        anims.push((T) => {
          const o = t.o ? t.o(T) : 1;
          if (o <= 0.001) { g.setAttribute("display", "none"); return; }
          g.setAttribute("display", "inline");
          if (t.o) g.setAttribute("opacity", o.toFixed(3));
          const s = t.s ? t.s(T) : 1;
          const sx = t.sx ? t.sx(T) : 1;
          const sy = t.sy ? t.sy(T) : 1;
          g.setAttribute("transform", `translate(${(t.x ? t.x(T) : 0).toFixed(2)} ${(t.y ? t.y(T) : 0).toFixed(2)}) rotate(${(t.r ? t.r(T) : 0).toFixed(2)}) scale(${(s * sx).toFixed(4)} ${(s * sy).toFixed(4)})`);
        });
        return g;
      },
      /* pop: nasce com mola em `em`, some em `ate` */
      pop(g, x, y, o) {
        const em = o.em;
        const ate = o.ate == null ? fim + 5 : o.ate;
        const s = o.s == null ? 1 : o.s;
        const bob = o.bob || 0;
        const f = lane([[em, 0], [em + (o.d || 0.28), s, o.ease || "back.out(2.6)"], [ate - 0.16, s], [ate, 0, "power2.in"]]);
        return c.trilha(g, { x, y: bob ? (T) => y + bob * Math.sin(T * 2.6 + x) : y, r: o.r || 0, s: f, o: (T) => (T >= em && T < ate ? 1 : 0) });
      },
      /* cai: vem de cima, bate e achata */
      cai(g, x, y, o) {
        const em = o.em;
        const ate = o.ate == null ? fim + 5 : o.ate;
        const s = o.s == null ? 1 : o.s;
        const d = o.d || 0.3;
        const fy = lane([[em, y - (o.alto || 760)], [em + d, y, "power2.in"]]);
        const fsy = lane([[em + d, 1], [em + d + 0.06, 0.74, "power2.out"], [em + d + 0.22, 1, "back.out(3)"]]);
        const fsx = lane([[em + d, 1], [em + d + 0.06, 1.2, "power2.out"], [em + d + 0.22, 1, "back.out(3)"]]);
        return c.trilha(g, { x, y: fy, r: o.r || 0, s, sx: fsx, sy: fsy, o: (T) => (T >= em && T < ate ? 1 : 0) });
      },
      /* voa: de um ponto a outro, com arco opcional */
      voa(g, a, b, o) {
        const u = lane([[o.em, 0], [o.ate, 1, o.ease || "power2.inOut"]]);
        const arco = o.arco || 0;
        return c.trilha(g, {
          x: (T) => a[0] + (b[0] - a[0]) * u(T),
          y: (T) => a[1] + (b[1] - a[1]) * u(T) - arco * Math.sin(u(T) * Math.PI),
          r: o.r ? (T) => o.r[0] + (o.r[1] - o.r[0]) * u(T) : 0,
          s: o.s ? (T) => o.s[0] + (o.s[1] - o.s[0]) * u(T) : 1,
          o: (T) => (T >= o.em && T < (o.some == null ? fim + 5 : o.some) ? 1 : 0),
        });
      },
      /* respingo: anel e pingos no ponto de impacto */
      respingo(x, y, em, o) {
        o = o || {};
        const s = o.s || 1;
        const L = LIQ[o.liq || "ouro"];
        const g = el("g", {}, o.parent || c.ator);
        const anel = el("ellipse", { cx: x, cy: y, fill: "none", stroke: L.l1, opacity: 0 }, g);
        const R = rng(Math.round(x + em * 10));
        const pg = [];
        for (let i = 0; i < 7; i++) pg.push({ n: el("circle", { r: (4 + R() * 6) * s, fill: i % 2 ? L.l1 : L.brilho, opacity: 0 }, g), a: -0.3 - R() * 2.5, v: (150 + R() * 240) * s });
        anims.push((T) => {
          const a = T - em;
          if (a < 0 || a > 0.5) {
            anel.setAttribute("opacity", 0);
            pg.forEach((q) => q.n.setAttribute("opacity", 0));
            return;
          }
          const q = a / 0.5;
          anel.setAttribute("rx", (20 + q * 130 * s).toFixed(1));
          anel.setAttribute("ry", (5 + q * 24 * s).toFixed(1));
          anel.setAttribute("stroke-width", (8 * (1 - q) * s).toFixed(1));
          anel.setAttribute("opacity", (1 - q).toFixed(2));
          pg.forEach((P0) => {
            P0.n.setAttribute("opacity", 1);
            P0.n.setAttribute("cx", (x + Math.cos(P0.a) * P0.v * a).toFixed(1));
            P0.n.setAttribute("cy", (y + Math.sin(P0.a) * P0.v * a + 900 * a * a).toFixed(1));
          });
        });
      },
      /* gota: cai por gravidade e respinga; devolve o tempo do impacto */
      gota(x, y0, y1, em, o) {
        o = o || {};
        const g = gotaDesenho(o.parent || c.ator, o.s || 1.3, o.liq);
        const d = Math.sqrt((2 * (y1 - y0)) / 1500);
        c.trilha(g, { x, y: (T) => y0 + 750 * (T - em) * (T - em), o: (T) => (T >= em && T < em + d ? 1 : 0) });
        if (o.respinga !== false) c.respingo(x, y1, em + d, o);
        return em + d;
      },
      /* personagens desta cena */
      heroi(o) {
        return vidro(c.ator, fg, id + "-v" + (c._n = (c._n || 0) + 1), Object.assign({ luz: c.lzAtor }, o || {}));
      },
      outro(o) {
        return vidro((o && o.pai) || c.ator, fg, id + "-v" + (c._n = (c._n || 0) + 1), Object.assign({ heroi: false, luz: null, liq: "rosa", forma: "alto", simples: true }, o || {}));
      },
      cerebro() {
        return cerebro(c.ator, fg, id + "-b" + (c._n = (c._n || 0) + 1));
      },
      mundo(nome, o) {
        c.W = window.Mundos[nome](c, o || {});
        return c.W;
      },
    };
    c.fundoCam = el("g", {}, bg);
    c.lzAtor = c.camada(lz, 1);
    c.ator = c.camada(fg, 1);
    c.fore = c.camada(fg, 1.9, { style: "filter:blur(7px)" });
    c.topo = el("g", {}, fg);

    const f = cfg.monta(c);

    function render(t) {
      const T = ini + t;
      const z = zoom(T);
      const px = panX(T);
      const py = panY(T);
      const k = hits.length ? Art.shake(hits, amps, T) : { x: 0, y: 0 };
      camadas.forEach((L) => {
        L.g.setAttribute("transform", `translate(${(CX + (px + k.x) * L.k).toFixed(2)} ${(CY + (py + k.y) * L.k).toFixed(2)}) scale(${(1 + (z - 1) * L.k).toFixed(4)}) translate(${-CX} ${-CY})`);
      });
      anims.forEach((a) => a(T));
      if (f) f(T);
    }

    const clock = { t: 0 };
    const tl = gsap.timeline({ paused: true });
    (cfg.textos || []).forEach((x) => {
      const em = x.em - ini;
      if (x.h) {
        tl.fromTo("#" + x.h, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power2.out" }, em - 0.02 < 0 ? 0 : em - 0.02);
        if (x.sai) tl.to("#" + x.h, { opacity: 0, duration: 0.14, ease: "power2.in" }, x.ate - ini - 0.14);
      }
      x.w.forEach((w, i) => {
        tl.fromTo("#" + w, { opacity: 0, scale: i ? 1.08 : 1.25, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.14, ease: "power4.out" }, em + i * 0.06);
        if (x.sai) tl.to("#" + w, { opacity: 0, duration: 0.12, ease: "power2.in" }, x.ate - ini - 0.12);
      });
    });
    (cfg.flash || []).forEach((tf) => {
      tl.fromTo("#" + id + "-flash", { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "power2.out", immediateRender: false }, tf - ini);
    });
    tl.to(clock, { t: DUR, duration: DUR, ease: "none", onUpdate: () => render(clock.t) }, 0);
    render(0);
    window.__timelines[id] = tl;
  }

  /* ---------- OURO: a gota cobre a tela e a cena seguinte abre no mesmo ouro ---------- */
  function borrao(parent, n, seed, cor) {
    const R = rng(seed);
    const itens = [];
    const g = el("g", { fill: cor }, parent);
    for (let i = 0; i < n; i++) itens.push({ c: el("circle", { r: 0 }, g), a: R() * 6.283, d: R(), r: 0.18 + R() * 0.3 });
    return itens;
  }
  /* cobre(c, x, y, t0, t1): uma massa de ouro nasce no ponto e termina de cobrir em t1 */
  function cobre(c, x, y, t0, t1) {
    const g = el("g", { display: "none" }, c.topo);
    const cam = ["#f0701a", "#ffb01f", "#ffe14a"].map((cor, i) => ({ itens: borrao(g, 16, 30 + i, cor), i }));
    const u = lane([[t0, 0], [t1, 1, "power2.in"]]);
    return (T) => {
      if (T < t0) { g.setAttribute("display", "none"); return; }
      g.setAttribute("display", "inline");
      const q = u(T);
      cam.forEach((C) => {
        const k = Math.max(0, q * 1.22 - C.i * 0.06);
        C.itens.forEach((I) => {
          const D = I.d * 1500 * k;
          I.c.setAttribute("cx", (x + Math.cos(I.a) * D).toFixed(1));
          I.c.setAttribute("cy", (y + Math.sin(I.a) * D).toFixed(1));
          I.c.setAttribute("r", (2200 * I.r * k * k + 70 * k).toFixed(1));
        });
      });
    };
  }
  /* abre(c, x, y, t0, d): começa inteiro de ouro e abre um buraco irregular a partir do ponto */
  function abre(c, x, y, t0, d) {
    const g = el("g", {}, c.topo);
    const cp = el("clipPath", { id: c.id + "-abre" }, Art.defsOf(c.fg));
    const pa = el("path", { "clip-rule": "evenodd" }, cp);
    const m = el("g", { "clip-path": `url(#${c.id}-abre)` }, g);
    el("rect", { x: -40, y: -40, width: 2000, height: 1160, fill: lin(c.fg, c.id + "-abg", 0, 0, 0, 1080, [[0, "#ffe14a"], [0.55, "#ffb01f"], [1, "#f0701a"]]) }, m);
    ticks(m, 60, [0, 0, 1920, 1080], { color: "#fff6b0", len: 22, width: 6, angle: 88, opacity: 0.7 }, 12);
    const bordaO = el("path", { fill: "none", stroke: "#fff6b0", "stroke-width": 12 }, g);
    const u = lane([[t0, 0], [t0 + d, 1, "power3.out"]]);
    const R = rng(77);
    const rugas = [];
    for (let i = 0; i < 28; i++) rugas.push(0.82 + R() * 0.3);
    return (T) => {
      const q = u(T);
      if (q >= 0.999) { g.setAttribute("display", "none"); return; }
      g.setAttribute("display", "inline");
      const r = q * 2500;
      let d2 = "";
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * 6.283;
        const rr = r * rugas[i];
        d2 += `${i ? "L" : "M"} ${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)} `;
      }
      d2 += "Z";
      pa.setAttribute("d", `M -60 -60 H 2000 V 1140 H -60 Z ${d2}`);
      bordaO.setAttribute("d", d2);
      bordaO.setAttribute("opacity", q > 0.01 ? 1 : 0);
    };
  }

  /* gota solta: gotaLivre(c, g, xy0, y1, em) é só uma trilha com gravidade */
  function gotaDesenho(parent, s, liq) {
    const L = LIQ[liq || "ouro"];
    const g = el("g", {}, parent);
    const inner = el("g", { transform: `scale(${s || 1})` }, g);
    el("path", { d: "M 0 -24 C 8 -8, 15 0, 15 9 C 15 18, 8 24, 0 24 C -8 24, -15 18, -15 9 C -15 0, -8 -8, 0 -24 Z", fill: L.l2 }, inner);
    el("path", { d: "M 0 -18 C 5 -6, 11 1, 11 9 C 11 15, 6 20, 0 20 C -6 20, -11 15, -11 9 C -11 1, -5 -6, 0 -18 Z", fill: L.l1 }, inner);
    el("ellipse", { cx: -4, cy: 8, rx: 3.2, ry: 5.5, fill: L.brilho }, inner);
    return g;
  }

  /* luz de solução: raios de ouro entram pelo alto e ficam girando devagar */
  function luzSolucao(c, x, y, em, o) {
    o = o || {};
    const g = el("g", { opacity: 0 }, c.lz);
    const raios = el("g", {}, g);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283;
      const w = 0.06 + (i % 3) * 0.02;
      el("path", { d: `M 0 0 L ${Math.cos(a - w) * 2600} ${Math.sin(a - w) * 2600} L ${Math.cos(a + w) * 2600} ${Math.sin(a + w) * 2600} Z`, fill: "#ff9a12", opacity: 0.4 }, raios);
    }
    el("circle", { r: 980, fill: rad(c.lz, c.id + "-sol", 0, 0, 980, [[0, "#ffe14a", 0.75], [0.4, "#ff9a12", 0.28], [1, "#ff5a2e", 0]]) }, g);
    const u = lane([[em, 0], [em + 0.5, o.forca || 1, "power2.out"]]);
    return (T) => {
      g.setAttribute("opacity", u(T).toFixed(3));
      g.setAttribute("transform", `translate(${x} ${y})`);
      raios.setAttribute("transform", `rotate(${((T - em) * 7).toFixed(2)})`);
    };
  }

  return { estado, HABITOS, vidro, cerebro, humor, gestos, GESTO, HUMOR, LIQ, VIDRO, cena, cobre, abre, gotaDesenho, luzSolucao, clamp };
})();
