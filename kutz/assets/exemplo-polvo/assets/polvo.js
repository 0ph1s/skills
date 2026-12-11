/* Personagens e peças deste filme: polvo, concha, tentáculo, tinta, bolhas, coral. */
(function () {
  const { el, rng, lin, rad, part, eye, ticks, pill, glow, arm, coral, bubbles, fish, jelly } = Art;

  const POLVO = {
    top: "#ff74ad", mid: "#e0206f", low: "#7a1250", rim: "#ffd3f1", shade: "#8e0d52", shine: "#ffe3f0",
    back: "#8e1058", backUnder: "#b43a84", front: "#d61a6e", frontUnder: "#ff9cc6", sucker: "#ffe3ee", suckerIn: "#c2185b",
    hi: "#ff9cc6", ring: "#ffe45c", socket: "#1a0547", brow: "#3d0637", spot: "#a30e5e",
  };

  const MANTLE = "M -96 8 C -138 -56, -126 -196, -10 -220 C 106 -232, 146 -104, 108 6 C 70 48, -62 48, -96 8 Z";

  function makeOctopus(parent, svg, id, Pin) {
    const P = Object.assign({}, POLVO, Pin || {});
    const root = el("g", { id }, parent);
    const backs = [0, 1, 2, 3].map(() => arm(root, { color: P.back, under: P.backUnder, hi: P.backUnder, sucker: P.backUnder, suckerIn: P.back }));
    const tBody = el("g", {}, root);
    /* sifão atrás do manto */
    el("path", { d: "M 88 -30 C 124 -36, 150 -20, 152 2 C 152 14, 138 16, 132 6 C 122 -6, 104 -4, 92 0 Z", fill: P.low }, tBody);
    const manto = part(tBody, svg, id + "-m", MANTLE, { fill: lin(svg, id + "-mg", 10, -226, -10, 46, [[0, P.top], [0.5, P.mid], [1, P.low]]), rim: P.rim });
    const D = manto.detalhe;
    el("path", { d: "M -136 -10 C -60 58, 70 58, 150 -22 L 160 90 L -150 90 Z", fill: P.shade, opacity: 0.85 }, D);
    el("path", { d: "M -132 -90 C -112 -150, -70 -190, -30 -206 C -90 -176, -112 -130, -116 -60 Z", fill: P.low, opacity: 0.35 }, D);
    /* pintas com miolo, maiores em cima */
    const R = rng(7);
    for (let i = 0; i < 17; i++) {
      const x = -84 + R() * 176;
      const y = -206 + R() * 110;
      const r = 5 + R() * 11;
      el("circle", { cx: x, cy: y, r, fill: P.spot }, D);
      el("circle", { cx: x - r * 0.25, cy: y - r * 0.25, r: r * 0.36, fill: P.top }, D);
    }
    pill(D, 36, -192, 70, 14, 14, P.shine, 0.9);
    pill(D, 88, -164, 20, 10, 42, P.shine, 0.75);
    ticks(D, 26, [-92, -22, 110, 36], { color: P.low, len: 7, width: 3, opacity: 0.55, angle: 86 }, 15);
    const olhoA = eye(tBody, svg, id + "-oa", -30, -62, 37, { ring: P.ring, bloom: P.top, bloomOp: 0.3, socket: P.socket, lid: P.mid, brow: P.brow });
    const olhoB = eye(tBody, svg, id + "-ob", 58, -68, 30, { ring: P.ring, bloom: P.top, bloomOp: 0.3, socket: P.socket, lid: P.mid, brow: P.brow });
    /* olhos fechados de felicidade */
    const feliz = el("g", { fill: "none", stroke: P.brow, "stroke-width": 11, "stroke-linecap": "round", opacity: 0 }, tBody);
    el("path", { d: "M -60 -56 Q -30 -96 0 -56" }, feliz);
    el("path", { d: "M 34 -62 Q 58 -96 84 -62" }, feliz);
    const boca = el("path", { fill: "none", stroke: P.brow, "stroke-width": 9, "stroke-linecap": "round" }, tBody);
    const fronts = [0, 1, 2, 3].map(() => arm(root, { color: P.front, under: P.frontUnder, hi: P.hi, sucker: P.sucker, suckerIn: P.suckerIn, rim: P.rim }));

    const rootsB = [[-52, 6], [-16, 12], [22, 12], [60, 6]];
    const rootsF = [[-74, 14], [-26, 26], [24, 26], [74, 14]];

    const api = {
      root,
      point(p, lx, ly) {
        const r = ((p.rot || 0) * Math.PI) / 180;
        const sx = lx * p.s * (p.sx || 1);
        const sy = ly * p.s * (p.sy || 1);
        return [p.x + sx * Math.cos(r) - sy * Math.sin(r), p.y + sx * Math.sin(r) + sy * Math.cos(r)];
      },
      /* arms: 8 poses, 0-3 de trás e 4-7 da frente; devolve as linhas de centro */
      pose(p) {
        tBody.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${(p.rot || 0).toFixed(2)}) scale(${(p.s * (p.sx || 1)).toFixed(4)} ${(p.s * (p.sy || 1)).toFixed(4)})`);
        const fe = p.feliz || 0;
        olhoA.g.setAttribute("opacity", fe > 0.5 ? 0 : 1);
        olhoB.g.setAttribute("opacity", fe > 0.5 ? 0 : 1);
        feliz.setAttribute("opacity", fe > 0.5 ? 1 : 0);
        const lk = p.look || [0.8, 0];
        olhoA.set(lk[0], lk[1], p.lid == null ? 0.15 : p.lid, p.brow || 0);
        olhoB.set(lk[0], lk[1], p.lid == null ? 0.15 : p.lid, p.brow || 0);
        const b = p.boca == null ? 0 : p.boca;
        boca.setAttribute("d", `M 2 -16 Q 18 ${(-16 + b * 22).toFixed(1)} 34 -18`);
        const out = [];
        backs.forEach((A, i) => {
          const q = p.arms[i];
          out[i] = A.set(api.point(p, rootsB[i][0], rootsB[i][1]), Object.assign({ w: 19 * p.s, side: 1 }, q));
        });
        fronts.forEach((A, i) => {
          const q = p.arms[i + 4];
          out[i + 4] = A.set(api.point(p, rootsF[i][0], rootsF[i][1]), Object.assign({ w: 25 * p.s, side: 1 }, q));
        });
        return out;
      },
    };
    return api;
  }

  /* ---- concha gigante: dobradiça em (0,0), abre para a esquerda ---- */
  const LOWER = "M 24 0 C 14 62, -92 124, -240 132 C -384 138, -486 92, -504 14 C -506 -2, -492 -8, -478 0 Q -454 15 -430 0 Q -406 15 -382 0 Q -358 15 -334 0 Q -310 15 -286 0 Q -262 15 -238 0 Q -214 15 -190 0 Q -166 15 -142 0 Q -118 13 -94 0 Q -62 11 -30 0 Z";

  function shellDetail(D, P, seed) {
    /* costelas em leque */
    for (let i = 0; i < 11; i++) {
      const a = 96 + i * 8.4;
      const r = (a * Math.PI) / 180;
      const x = Math.cos(r) * 540 * 1.0;
      const y = Math.sin(r) * 260;
      el("path", { d: `M 20 4 Q ${(x * 0.5).toFixed(1)} ${(y * 0.5 + 18).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`, stroke: P.rib, "stroke-width": 15 - i * 0.2, fill: "none", opacity: 0.85 }, D);
      el("path", { d: `M 22 0 Q ${(x * 0.5 + 8).toFixed(1)} ${(y * 0.5 + 10).toFixed(1)} ${(x + 10).toFixed(1)} ${(y - 6).toFixed(1)}`, stroke: P.ribHi, "stroke-width": 3.4, fill: "none", opacity: 0.7 }, D);
    }
    /* anéis de crescimento */
    [0.45, 0.7, 0.9].forEach((k, i) => el("path", { d: `M ${(-500 * k).toFixed(0)} 4 C ${(-470 * k).toFixed(0)} ${(90 * k).toFixed(0)}, ${(-180 * k).toFixed(0)} ${(150 * k).toFixed(0)}, ${(14 * k).toFixed(0)} ${(30 * k).toFixed(0)}`, stroke: P.deep, "stroke-width": 7, fill: "none", opacity: 0.55 }, D));
    el("path", { d: "M 40 40 C -80 130, -320 170, -520 60 L -520 180 L 60 180 Z", fill: P.deep, opacity: 0.5 }, D);
    pill(D, -300, 26, 84, 13, 6, P.shine, 0.9);
    pill(D, -390, 34, 24, 10, 20, P.shine, 0.8);
    pill(D, -170, 22, 40, 11, 8, P.shine, 0.75);
    ticks(D, 40, [-470, 30, -40, 118], { color: P.deep, len: 9, width: 3.4, opacity: 0.6, angle: 75 }, seed);
    /* cracas */
    const R = rng(seed + 3);
    for (let i = 0; i < 9; i++) {
      const x = -440 + R() * 370;
      const y = 46 + R() * 66;
      const r = 5 + R() * 8;
      el("circle", { cx: x, cy: y, r, fill: P.ribHi }, D);
      el("circle", { cx: x, cy: y, r: r * 0.5, fill: P.deep }, D);
    }
  }

  function makeClam(parent, svg, id, Pin) {
    const P = Object.assign({ top: "#ff9acb", mid: "#c9186a", low: "#5a0f6e", rim: "#ffd3f1", rib: "#8c1062", ribHi: "#ffb3da", deep: "#3d0a5a", shine: "#ffe3f0", in1: "#14033f", in2: "#3a0a78", frill1: "#c94ae0", frill2: "#ff7ac8", eye: "#7df0ff" }, Pin || {});
    const root = el("g", { id }, parent);
    const upper = el("g", {}, root);
    const gU = lin(svg, id + "-gu", -240, 10, -240, 138, [[0, P.top], [0.42, P.mid], [1, P.low]]);
    const gL = lin(svg, id + "-gl", -240, 0, -240, 138, [[0, P.top], [0.42, P.mid], [1, P.low]]);
    const flipU = el("g", { transform: "scale(1 -1)" }, upper);
    const su = part(flipU, svg, id + "-u", LOWER, { fill: gU, rim: P.rim, rimX: 3, rimY: 6 });
    shellDetail(su.detalhe, P, 31);

    /* miolo: recortado por uma cunha entre as duas valvas */
    const wedge = el("clipPath", { id: id + "-w" }, svg.querySelector("defs"));
    const wedgeP = el("path", {}, wedge);
    const inner = el("g", { "clip-path": `url(#${id}-w)` }, root);
    el("circle", { cx: -200, cy: -60, r: 520, fill: rad(svg, id + "-ig", -300, -30, 420, [[0, P.in2], [1, P.in1]]) }, inner);
    const R = rng(12);
    const frillU = el("g", {}, inner);
    for (let i = 0; i < 16; i++) el("circle", { cx: -490 + i * 30, cy: 8 + (R() - 0.5) * 8, r: 24 + R() * 8, fill: i % 2 ? P.frill1 : "#9a2ed1" }, frillU);
    const eyesG = el("g", {}, frillU);
    const oA = eye(eyesG, svg, id + "-oa", -210, 74, 30, { ring: P.eye, socket: "#050228", lid: "#3a0a78", brow: "#050228" });
    const oB = eye(eyesG, svg, id + "-ob", -130, 68, 25, { ring: P.eye, socket: "#050228", lid: "#3a0a78", brow: "#050228" });
    const frillL = el("g", {}, inner);
    for (let i = 0; i < 17; i++) el("circle", { cx: -500 + i * 30, cy: -6 + (R() - 0.5) * 8, r: 26 + R() * 10, fill: i % 2 ? P.frill2 : P.frill1 }, frillL);
    ticks(frillL, 26, [-490, -28, -20, 6], { color: "#ffe3f0", len: 6, width: 2.6, opacity: 0.7, angle: 80 }, 5);
    const slot = el("g", {}, root);

    const lower = el("g", {}, root);
    const sl = part(lower, svg, id + "-l", LOWER, { fill: gL, rim: P.rim, rimX: 0, rimY: -5 });
    shellDetail(sl.detalhe, P, 41);

    return {
      root,
      slot,
      /* ponto local da valva de baixo para cena */
      point(p, lx, ly) {
        return [p.x + lx * p.s, p.y + ly * p.s];
      },
      /* ponto na borda da valva de cima */
      upperPoint(p, lx, ly) {
        const a = (((p.open || 0) * Math.PI) / 180) * 1;
        const nx = lx * Math.cos(a) - ly * Math.sin(a);
        const ny = lx * Math.sin(a) + ly * Math.cos(a);
        return [p.x + nx * p.s, p.y + ny * p.s];
      },
      pose(p) {
        const o = p.open || 0;
        root.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${(p.rot || 0).toFixed(2)}) scale(${p.s.toFixed(4)})`);
        upper.setAttribute("transform", `rotate(${o.toFixed(2)})`);
        frillU.setAttribute("transform", `rotate(${o.toFixed(2)})`);
        const rr = (o * Math.PI) / 180;
        const R0 = 505;
        const tipx = -R0 * Math.cos(rr);
        const tipy = -R0 * Math.sin(rr);
        wedgeP.setAttribute("d", o <= 0.05 ? "M 0 0 Z" : `M 10 0 L ${tipx.toFixed(1)} ${tipy.toFixed(1)} A ${R0} ${R0} 0 0 0 ${-R0} 4 Z`);
        oA.set(-0.9, 0.1, p.lid == null ? 0.2 : p.lid, p.brow || 0);
        oB.set(-0.9, 0.1, p.lid == null ? 0.2 : p.lid, p.brow || 0);
      },
    };
  }

  /* pérola com luz em camadas */
  function pearl(parent, svg, id, r) {
    const g = el("g", {}, parent);
    const gl = glow(g, svg, id + "-gl", 0, 0, r, { bloom: "#9ff0ff", rings: [[3.3, "#7df0ff", 0.14], [2.4, "#ff9cf0", 0.18], [1.7, "#ffffff", 0.22]], core: 0 });
    gl.core.setAttribute("r", 0);
    el("circle", { r, fill: rad(svg, id + "-p", -r * 0.3, -r * 0.35, r * 1.5, [[0, "#ffffff"], [0.45, "#ffeefb"], [0.8, "#c9d4ff"], [1, "#a78bff"]]) }, g);
    el("path", { d: `M ${-r * 0.82} ${r * 0.28} A ${r * 0.9} ${r * 0.9} 0 0 0 ${r * 0.62} ${r * 0.66}`, fill: "none", stroke: "#ff9cf0", "stroke-width": r * 0.1, "stroke-linecap": "round", opacity: 0.75 }, g);
    el("ellipse", { cx: -r * 0.34, cy: -r * 0.4, rx: r * 0.26, ry: r * 0.15, fill: "#fff", transform: `rotate(-32 ${-r * 0.34} ${-r * 0.4})` }, g);
    return { g, gl };
  }

  window.Polvo = { arm, makeOctopus, makeClam, pearl, coral, bubbles, fish, jelly, POLVO };
})();
