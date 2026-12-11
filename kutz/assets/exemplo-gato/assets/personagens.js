/* Personagens e peças do filme: gato, estrela cadente, corações, fantasminha, telhas e cidade. */
window.Filme = (function () {
  const { el, rng, lin, part, eye, ticks, pill, glow, arm, limb, defsOf } = Art;

  /* ---- paletas: uma normal e uma em contraluz ---- */
  const GATO = {
    top: "#ffc92e", mid: "#ff7f14", low: "#d4300f", rim: "#fff2ad", shade: "#a3123f", stripe: "#c42a0e", stripeHi: "#ffb02e",
    belly: "#fff0c2", bellyShade: "#ffb98a", leg: "#f0640f", legHi: "#ffc94d", far: "#a31a3a", farHi: "#d9481e", paw: "#fff0c2", pawShade: "#ffb98a",
    ear: "#ff8fc0", earDeep: "#c2307a", nose: "#ff3f86", mouth: "#4a0530", tongue: "#ff5a8f", tooth: "#fffbe0", socket: "#1a0547", ring: "#d8ff3b",
    bloom: "#ff9a1f", brow: "#7a1022", lid: "#ff7f14", whisker: "#fff7d6", shine: "#fff7bd", deep: "#6b0a2c", claw: "#fffbe0",
  };
  const GATO_SOMBRA = {
    top: "#4a1fb0", mid: "#231a86", low: "#120a58", rim: "#fff6a0", shade: "#0c0648", stripe: "#0e0750", stripeHi: "#5a3fd0",
    belly: "#3a22a0", bellyShade: "#1c1272", leg: "#231a86", legHi: "#7a5cf0", far: "#120a58", farHi: "#2c1a96", paw: "#3a22a0", pawShade: "#1c1272",
    ear: "#7a2fb8", earDeep: "#2c1296", nose: "#c2308a", mouth: "#07022c", tongue: "#c2308a", tooth: "#fff6a0", socket: "#050228", ring: "#ffe45c",
    bloom: "#ffd000", brow: "#07022c", lid: "#231a86", whisker: "#fff6a0", shine: "#c9b8ff", deep: "#07022c", claw: "#fff6a0",
  };

  const CORPO = "M -152 12 C -168 -58, -104 -98, -24 -90 C 48 -98, 128 -84, 134 -20 C 138 42, 82 76, 0 72 C -92 78, -142 62, -152 12 Z";
  const CABECA = "M 4 -108 C 72 -112, 128 -68, 126 -6 C 126 20, 118 42, 106 58 C 86 90, 42 100, 4 98 C -32 100, -62 92, -86 76 C -100 84, -116 84, -128 76 C -120 68, -116 60, -114 50 C -126 50, -138 44, -148 34 C -134 28, -126 16, -124 -2 C -128 -66, -62 -106, 4 -108 Z";
  const ORELHA_P = "M -106 -44 C -118 -96, -120 -150, -104 -190 C -96 -200, -86 -198, -78 -190 C -50 -164, -26 -130, -10 -92 Z";
  const ORELHA_L = "M 30 -96 C 48 -136, 76 -168, 104 -186 C 114 -192, 122 -186, 124 -176 C 130 -136, 124 -92, 112 -52 Z";

  function makeCat(parent, svg, id, opts) {
    const P = Object.assign({}, (opts && opts.pal) || GATO);
    const root = el("g", { id }, parent);
    const sombra = el("ellipse", { rx: 10, ry: 10, fill: "#0a0238", opacity: 0 }, root);

    function perna(pai, far) {
      const L = limb(pai, { color: far ? P.far : P.leg, hi: far ? P.farHi : P.legHi, w1: 40, w2: 30 });
      const pata = el("g", {}, pai);
      el("ellipse", { rx: 25, ry: 17, cy: -2, fill: far ? P.far : P.paw }, pata);
      el("ellipse", { rx: 25, ry: 8, cy: 8, fill: far ? P.deep : P.pawShade, opacity: 0.8 }, pata);
      if (!far) [-11, 2, 15].forEach((x) => el("line", { x1: x, y1: 0, x2: x, y2: 12, stroke: P.deep, "stroke-width": 3.4, "stroke-linecap": "round", opacity: 0.7 }, pata));
      const garras = el("g", { opacity: 0, fill: P.claw }, pata);
      [-14, 0, 14].forEach((x) => el("path", { d: `M ${x - 5} 10 L ${x} 34 L ${x + 5} 10 Z` }, garras));
      return { L, pata, garras };
    }

    const longe = el("g", {}, root);
    const backFar = perna(longe, true);
    const frontFar = perna(longe, true);

    /* rabo: Art.arm dá a curva; as listras e o tufo saem da linha de centro */
    const raboG = el("g", {}, root);
    const rabo = arm(raboG, { color: P.mid, under: P.low, hi: P.top, rim: P.rim });
    const listras = [5, 8, 11, 14].map(() => el("line", { stroke: P.stripe, "stroke-linecap": "round" }, raboG));
    const tufo = el("ellipse", { fill: P.mid }, raboG);
    const tufoP = el("ellipse", { fill: P.stripe }, raboG);

    /* corpo */
    const tBody = el("g", {}, root);
    const corpo = part(tBody, svg, id + "-cp", CORPO, { fill: lin(svg, id + "-cg", 0, -96, 0, 76, [[0, P.top], [0.45, P.mid], [1, P.low]]), rim: P.rim });
    const D = corpo.detalhe;
    el("path", { d: "M -170 18 C -90 72, 70 76, 150 -2 L 170 110 L -180 110 Z", fill: P.shade, opacity: 0.8 }, D);
    el("path", { d: "M -66 62 C -30 30, 60 28, 110 40 C 96 74, -40 92, -66 62 Z", fill: P.belly, opacity: 0.92 }, D);
    [-112, -66, -20, 26, 72].forEach((x, i) => {
      el("path", { d: `M ${x - 15} -104 Q ${x - 18} -56 ${x + 1} ${-22 + i * 2} Q ${x + 12} -60 ${x + 15} -104 Z`, fill: P.stripe }, D);
      el("path", { d: `M ${x + 16} -100 Q ${x + 14} -74 ${x + 10} -56`, stroke: P.stripeHi, "stroke-width": 3.4, "stroke-linecap": "round", fill: "none", opacity: 0.6 }, D);
    });
    pill(D, -40, -74, 64, 11, -3, P.shine, 0.75);
    pill(D, 44, -74, 22, 9, 8, P.shine, 0.65);
    ticks(D, 30, [-140, -20, 110, 40], { color: P.deep, len: 7, width: 3, opacity: 0.45, angle: 80 }, 11);

    const perto = el("g", {}, root);
    const backNear = perna(perto, false);
    const frontNear = perna(perto, false);

    /* cabeça: origem no centro, olhando para a direita */
    const tHead = el("g", {}, root);
    const head = el("g", {}, tHead);
    function orelha(d, cx, cy, inner, seed) {
      const g = el("g", {}, head);
      const o = part(g, svg, id + "-e" + seed, d, { fill: P.mid, rim: P.rim });
      el("path", { d: inner, fill: P.ear }, o.detalhe);
      el("path", { d: inner, fill: P.earDeep, opacity: 0.55, transform: `translate(${cx > 0 ? 8 : -8} 18) scale(0.78)` }, o.detalhe);
      ticks(o.detalhe, 7, [cx - 26, cy - 40, cx + 26, cy + 26], { color: P.rim, len: 12, width: 2.6, opacity: 0.55, angle: 90 }, seed);
      return { g, cx, cy };
    }
    const orelhaL = orelha(ORELHA_L, 92, -92, "M 62 -96 C 76 -126, 92 -150, 108 -162 C 112 -128, 108 -96, 100 -70 Z", 31);
    const orelhaP = orelha(ORELHA_P, -80, -92, "M -92 -66 C -100 -104, -102 -140, -94 -168 C -72 -146, -54 -122, -40 -92 Z", 37);

    const cab = part(head, svg, id + "-hd", CABECA, { fill: lin(svg, id + "-hg", 10, -112, -10, 100, [[0, P.top], [0.5, P.mid], [1, P.low]]), rim: P.rim });
    const H = cab.detalhe;
    el("path", { d: "M -150 34 C -84 96, 56 110, 136 26 L 140 120 L -160 120 Z", fill: P.shade, opacity: 0.75 }, H);
    /* M da testa de gato malhado e riscos do rosto */
    [[20, -112, 6], [52, -106, 12], [-14, -108, -8]].forEach((q) => pill(H, q[0], q[1] + 22, 46, 13, 90 + q[2], P.stripe, 1));
    [[-122, -14, 44, 4], [-120, 18, 50, -6], [-104, 46, 38, -14]].forEach((q) => pill(H, q[0] + 20, q[1], q[2], 13, q[3], P.stripe, 1));
    pill(H, -44, -86, 54, 12, -24, P.shine, 0.85);
    pill(H, -82, -56, 16, 9, -50, P.shine, 0.7);
    ticks(H, 16, [-100, 28, 14, 74], { color: P.deep, len: 6, width: 2.8, opacity: 0.5, angle: 70 }, 41);

    /* boca atrás do focinho: abre para baixo */
    const boca = el("ellipse", { cx: 50, fill: P.mouth, opacity: 0 }, head);
    const lingua = el("ellipse", { cx: 52, fill: P.tongue, opacity: 0 }, head);
    const dentes = el("g", { fill: P.tooth, opacity: 0 }, head);
    el("path", { d: "M 28 52 L 34 70 L 40 52 Z" }, dentes);
    el("path", { d: "M 60 52 L 66 68 L 72 52 Z" }, dentes);
    /* focinho */
    el("ellipse", { cx: 26, cy: 42, rx: 37, ry: 28, fill: P.belly }, head);
    el("ellipse", { cx: 76, cy: 40, rx: 31, ry: 26, fill: P.belly }, head);
    el("ellipse", { cx: 22, cy: 56, rx: 30, ry: 11, fill: P.bellyShade, opacity: 0.7 }, head);
    [[10, 38], [22, 48], [4, 50], [34, 34]].forEach((q) => el("circle", { cx: q[0], cy: q[1], r: 2.8, fill: P.bellyShade }, head));
    [[70, 34], [88, 40], [78, 48]].forEach((q) => el("circle", { cx: q[0], cy: q[1], r: 2.4, fill: P.bellyShade }, head));
    el("path", { d: "M 34 14 C 40 8, 62 8, 68 14 C 70 22, 56 32, 51 32 C 46 32, 32 22, 34 14 Z", fill: P.nose }, head);
    pill(head, 48, 15, 16, 5, 0, P.shine, 0.85);
    const riso = el("path", { d: "M 51 32 L 51 42 M 51 42 Q 42 56 26 50 M 51 42 Q 60 54 76 48", fill: "none", stroke: P.deep, "stroke-width": 5, "stroke-linecap": "round" }, head);

    const oP = eye(head, svg, id + "-op", -8, -24, 38, { ring: P.ring, socket: P.socket, lid: P.lid, brow: P.brow, bloom: P.bloom, bloomOp: 0.28 });
    const oL = eye(head, svg, id + "-ol", 82, -28, 29, { ring: P.ring, socket: P.socket, lid: P.lid, brow: P.brow, bloom: P.bloom, bloomOp: 0.28 });
    /* reflexo que anda dentro do olho e redemoinho de zonzo */
    const reflexo = [[-8, -24, 38], [82, -28, 29]].map((q) => {
      const g = el("g", { opacity: 0, transform: `translate(${q[0]} ${q[1]})` }, head);
      const s = el("g", {}, g);
      Art.star4(s, 0, 0, q[2] * 0.6, "#ff8a12");
      Art.star4(s, 0, 0, q[2] * 0.34, "#ffe04a");
      return { g, s, R: q[2] };
    });
    const tontos = [[-8, -24, 38], [82, -28, 29]].map((q) => {
      const g = el("g", { opacity: 0, transform: `translate(${q[0]} ${q[1]})` }, head);
      el("circle", { r: q[2], fill: P.socket }, g);
      const sp = el("path", { fill: "none", stroke: P.ring, "stroke-width": q[2] * 0.15, "stroke-linecap": "round" }, g);
      let d = "M 0 0";
      for (let i = 1; i <= 30; i++) {
        const a = i * 0.56;
        const r = (i / 30) * q[2] * 0.82;
        d += ` L ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
      }
      sp.setAttribute("d", d);
      return { g, sp };
    });
    /* bigodes */
    const bigodes = el("g", { fill: "none", stroke: P.whisker, "stroke-width": 3.6, "stroke-linecap": "round" }, head);
    ["M 2 40 Q -60 26 -112 40", "M 2 48 Q -54 50 -108 70", "M 6 56 Q -40 72 -84 98", "M 96 34 Q 132 22 168 30", "M 98 42 Q 134 42 166 56"].forEach((d) => el("path", { d }, bigodes));

    const QUADRIS = { fn: [92, 42], ff: [116, 36], bn: [-112, 42], bf: [-88, 36] };
    const NECK = [132, -66];

    const fx = (n) => n.toFixed(2);

    function aplicaPerna(Q, H0, F, l1, l2, dobra, w, garra, ang) {
      Q.L.set(H0, F, l1, l2, dobra);
      const ch = Q.L.g.children;
      ch[0].setAttribute("stroke-width", fx(30 * w));
      ch[1].setAttribute("stroke-width", fx(40 * w));
      ch[2].setAttribute("stroke-width", fx(Math.max(2, 7 * w)));
      /* o limb encurta o alvo que passa do alcance: a pata acompanha o mesmo ponto */
      const dx = F[0] - H0[0];
      const dy = F[1] - H0[1];
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d, (l1 + l2) * 0.998) / d;
      const ax = H0[0] + dx * k;
      const ay = H0[1] + dy * k;
      Q.pata.setAttribute("transform", `translate(${fx(ax)} ${fx(ay)}) rotate(${fx(ang || 0)}) scale(${fx(w)})`);
      Q.garras.setAttribute("opacity", garra ? 1 : 0);
    }

    const api = {
      root,
      point(p, lx, ly) {
        const r = ((p.rot || 0) * Math.PI) / 180;
        const fl = p.flip || 1;
        const sx = lx * fl * p.s * (p.sx == null ? 1 : p.sx);
        const sy = ly * p.s * (p.sy == null ? 1 : p.sy);
        return [p.x + sx * Math.cos(r) - sy * Math.sin(r), p.y + sx * Math.sin(r) + sy * Math.cos(r)];
      },
      /* ponto na cabeça, em coordenadas de cena */
      headPoint(p, lx, ly) {
        const hr = ((p.head || 0) * Math.PI) / 180;
        const hs = p.hs == null ? 1 : p.hs;
        const nx = NECK[0] + (p.neckX || 0) + hs * (lx * Math.cos(hr) - ly * Math.sin(hr));
        const ny = NECK[1] + (p.neckY || 0) + hs * (lx * Math.sin(hr) + ly * Math.cos(hr));
        return api.point(p, nx, ny);
      },
      /* {x,y,s,flip,rot,sx,sy, head,hs,neckX,neckY,hsx,hsy, ear,look,lid,brow,boca,tonto,umOlho,riso, reflexo:[x,y,escala],
          tail:{ang,len,curl,wave,phase}, feet:[frentePerto, trasPerto, frenteLonge, trasLonge], dobras:[4], pernas:[l1,l2], garra, patas:[4 ângulos], ground, shadow, shadowOp} */
      pose(p) {
        const fl = p.flip || 1;
        const sx = p.sx == null ? 1 : p.sx;
        const sy = p.sy == null ? 1 : p.sy;
        const T = `translate(${fx(p.x)} ${fx(p.y)}) rotate(${fx(p.rot || 0)}) scale(${(fl * p.s * sx).toFixed(4)} ${(p.s * sy).toFixed(4)})`;
        tBody.setAttribute("transform", T);
        tHead.setAttribute("transform", T);
        const hs = p.hs == null ? 1 : p.hs;
        head.setAttribute("transform", `translate(${fx(NECK[0] + (p.neckX || 0))} ${fx(NECK[1] + (p.neckY || 0))}) rotate(${fx(p.head || 0)}) scale(${(hs * (p.hsx || 1)).toFixed(4)} ${(hs * (p.hsy || 1)).toFixed(4)})`);

        const e = p.ear == null ? 0 : p.ear;
        orelhaP.g.setAttribute("transform", `rotate(${fx(e * -16)} -60 -70)`);
        orelhaL.g.setAttribute("transform", `rotate(${fx(e * 14)} 80 -70)`);

        const lk = p.look || [0.6, 0];
        const lid = p.lid == null ? 0.15 : p.lid;
        const br = p.brow || 0;
        oP.set(lk[0], lk[1], lid, br);
        oL.set(lk[0], lk[1], p.lidL == null ? lid : p.lidL, br);
        const tz = p.tonto ? 1 : 0;
        oP.g.setAttribute("opacity", tz ? 0 : 1);
        oL.g.setAttribute("opacity", tz ? 0 : 1);
        tontos.forEach((T2, i) => {
          T2.g.setAttribute("opacity", tz);
          T2.sp.setAttribute("transform", `rotate(${fx((p.giro || 0) * (i ? -1 : 1))})`);
        });
        if (p.umOlho) {
          /* zonzo só de um lado: o olho de perto já abriu */
          oP.g.setAttribute("opacity", 1);
          tontos[0].g.setAttribute("opacity", 0);
        }
        reflexo.forEach((Rf) => {
          if (!p.reflexo || tz) { Rf.g.setAttribute("opacity", 0); return; }
          Rf.g.setAttribute("opacity", 1);
          Rf.s.setAttribute("transform", `translate(${fx(p.reflexo[0] * Rf.R * 0.5)} ${fx(p.reflexo[1] * Rf.R * 0.5)}) scale(${fx(p.reflexo[2])})`);
        });

        const b = p.boca || 0;
        boca.setAttribute("opacity", b > 0.03 ? 1 : 0);
        boca.setAttribute("cy", fx(50 + 26 * b));
        boca.setAttribute("rx", fx(16 + 28 * b));
        boca.setAttribute("ry", fx(Math.max(0.1, 46 * b)));
        lingua.setAttribute("opacity", b > 0.2 ? 1 : 0);
        lingua.setAttribute("cy", fx(50 + 48 * b));
        lingua.setAttribute("rx", fx(8 + 18 * b));
        lingua.setAttribute("ry", fx(4 + 20 * b));
        dentes.setAttribute("opacity", b > 0.35 ? 1 : 0);
        riso.setAttribute("opacity", b > 0.25 ? 0 : 1);

        /* patas em coordenadas de cena */
        const w = p.s;
        const lens = p.pernas || [100, 100];
        const dob = p.dobras || [1, -1, 1, -1];
        const ang = p.patas || [0, 0, 0, 0];
        const qs = [
          [frontNear, QUADRIS.fn],
          [backNear, QUADRIS.bn],
          [frontFar, QUADRIS.ff],
          [backFar, QUADRIS.bf],
        ];
        qs.forEach((q, i) => {
          const h0 = api.point(p, q[1][0], q[1][1]);
          aplicaPerna(q[0], h0, p.feet[i], lens[0] * w, lens[1] * w, dob[i] * fl, w, i === 0 && p.garra, ang[i]);
        });

        /* rabo */
        const tr = api.point(p, -142, -8);
        const tq = p.tail || {};
        const pts = rabo.set(tr, { ang: tq.ang == null ? 180 : tq.ang, len: (tq.len || 300) * w, curl: tq.curl || 0, wave: tq.wave || 0, phase: tq.phase || 0, w: 31 * w, side: 1 });
        [5, 8, 11, 14].forEach((ix, i) => {
          const q = pts[ix];
          const L = listras[i];
          L.setAttribute("x1", fx(q[0] + q.n[0] * q.w * 0.92));
          L.setAttribute("y1", fx(q[1] + q.n[1] * q.w * 0.92));
          L.setAttribute("x2", fx(q[0] - q.n[0] * q.w * 0.92));
          L.setAttribute("y2", fx(q[1] - q.n[1] * q.w * 0.92));
          L.setAttribute("stroke-width", fx(9 * w));
        });
        const fim = pts[pts.length - 2];
        const antes = pts[pts.length - 5];
        const tfT = `translate(${fx(fim[0])} ${fx(fim[1])}) rotate(${fx((Math.atan2(fim[1] - antes[1], fim[0] - antes[0]) * 180) / Math.PI)})`;
        tufo.setAttribute("rx", fx(46 * w));
        tufo.setAttribute("ry", fx(19 * w));
        tufo.setAttribute("transform", tfT + ` translate(${fx(-22 * w)} 0)`);
        tufoP.setAttribute("rx", fx(20 * w));
        tufoP.setAttribute("ry", fx(15 * w));
        tufoP.setAttribute("transform", tfT + ` translate(${fx(8 * w)} 0)`);

        if (p.ground != null) {
          sombra.setAttribute("cx", fx(p.shadow == null ? p.x : p.shadow));
          sombra.setAttribute("cy", fx(p.ground));
          sombra.setAttribute("rx", fx((p.shadowW || 190) * w));
          sombra.setAttribute("ry", fx(20 * w));
          sombra.setAttribute("opacity", p.shadowOp == null ? 0.85 : p.shadowOp);
          if (p.shadowCor) sombra.setAttribute("fill", p.shadowCor);
        }
      },
    };
    return api;
  }

  /* ---- estrela cadente: cauda em cunhas chapadas, anéis e corpo de cinco pontas ---- */
  function pontas(r, r2) {
    let d = "";
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const q = i % 2 ? r2 : r;
      d += `${i ? "L" : "M"} ${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)} `;
    }
    return d + "Z";
  }
  /* A luz (cauda e anéis) pode ir para outra camada: um <svg> com mix-blend-mode:screen na própria tag.
     Dentro do svg de atores o screen não enxerga o fundo, porque z-index isola, e a luz fica bege. */
  function makeStar(parent, svg, id, r, o) {
    o = o || {};
    const lz = o.luz || parent;
    const lzSvg = o.luz || svg;
    const gLuz = el("g", {}, lz);
    const g = el("g", {}, parent);
    const cauda = el("g", {}, gLuz);
    const L = o.len || 560;
    [[1, r * 1.05, "#ff5a2e", 0.5], [0.78, r * 0.72, "#ffa52e", 0.7], [0.56, r * 0.42, "#fff4b0", 0.95]].forEach((c) => {
      el("path", { d: `M 0 ${-c[1]} Q ${-L * c[0] * 0.4} ${-c[1] * 0.55} ${-L * c[0]} 0 Q ${-L * c[0] * 0.4} ${c[1] * 0.55} 0 ${c[1]} Z`, fill: c[2], opacity: c[3] }, cauda);
    });
    const R = rng(o.seed || 5);
    const fagulhas = [];
    for (let i = 0; i < 14; i++) {
      const dist = (0.2 + R() * 0.9) * L;
      const off = (R() - 0.5) * r * 1.9;
      const n = i % 3 === 0 ? Art.star4(cauda, -dist, off, 8 + R() * 11, "#fffbd0") : el("circle", { cx: -dist, cy: off, r: 2.5 + R() * 4, fill: i % 2 ? "#ffe04a" : "#fff" }, cauda);
      fagulhas.push({ n, f: 9 + R() * 16, ph: R() * 6 });
    }
    const luz = glow(gLuz, lzSvg, id + "-gl", 0, 0, r, { bloom: "#ff7a12", rings: [[2.5, "#d0157a", 0.55], [1.9, "#ff4a12", 0.65], [1.45, "#ffa000", 0.85]], core: 0.01 });
    const corpo = el("g", { "stroke-linejoin": "round" }, g);
    el("path", { d: pontas(r * 1.04, r * 0.5), fill: "#ff8a12", stroke: "#ff8a12", "stroke-width": r * 0.22 }, corpo);
    el("path", { d: pontas(r * 0.9, r * 0.44), fill: "#ffe04a", stroke: "#ffe04a", "stroke-width": r * 0.16 }, corpo);
    el("path", { d: pontas(r * 0.54, r * 0.27), fill: "#fff", stroke: "#fff", "stroke-width": r * 0.1 }, corpo);
    return {
      g,
      gLuz,
      cauda,
      corpo,
      luz,
      visivel(v) {
        g.setAttribute("opacity", v);
        gLuz.setAttribute("opacity", v);
      },
      render(x, y, ang, s, t, cs) {
        const T = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${s.toFixed(3)})`;
        g.setAttribute("transform", T);
        gLuz.setAttribute("transform", T);
        cauda.setAttribute("transform", `scale(${(cs == null ? 1 : cs).toFixed(3)} ${(0.94 + 0.06 * Math.sin(t * 41)).toFixed(3)})`);
        corpo.setAttribute("transform", `rotate(${(-ang + t * 170).toFixed(1)})`);
        luz.g.setAttribute("transform", `scale(${(1 + 0.05 * Math.sin(t * 27)).toFixed(3)})`);
        fagulhas.forEach((F) => F.n.setAttribute("opacity", (0.45 + 0.55 * Math.sin(t * F.f + F.ph)).toFixed(2)));
      },
    };
  }

  /* ---- poeira: bolhas chapadas que crescem e somem ---- */
  function makePuffs(parent, n, cores, seed) {
    const g = el("g", {}, parent);
    const R = rng(seed);
    const itens = [];
    for (let i = 0; i < n; i++) {
      itens.push({ c: el("circle", { fill: cores[i % cores.length], opacity: 0 }, g), a: Math.PI + R() * Math.PI, v: 0.45 + R() * 0.75, r: 26 + R() * 46, life: 0.28 + R() * 0.3 });
    }
    return {
      g,
      render(t, t0, x, y, alcance) {
        itens.forEach((I) => {
          const a = t - t0;
          if (a < 0 || a > I.life) { I.c.setAttribute("opacity", 0); return; }
          const q = 1 - Math.pow(1 - a / I.life, 3);
          I.c.setAttribute("opacity", 1);
          I.c.setAttribute("cx", (x + Math.cos(I.a) * alcance * I.v * q).toFixed(1));
          I.c.setAttribute("cy", (y + Math.sin(I.a) * alcance * 0.42 * I.v * q).toFixed(1));
          I.c.setAttribute("r", (I.r * (1 - (a / I.life) * (a / I.life)) * (0.5 + q * 0.7)).toFixed(1));
        });
      },
    };
  }

  /* ---- corações: cada um em duas metades, para quebrar ---- */
  const CORACAO_E = "M 0 32 C -54 2, -48 -36, -19 -36 C -9 -36, -3 -30, 0 -21 L 6 -9 L -5 3 L 4 16 Z";
  const CORACAO_D = "M 0 32 C 54 2, 48 -36, 19 -36 C 9 -36, 3 -30, 0 -21 L 6 -9 L -5 3 L 4 16 Z";
  function makeHearts(parent, svg, id, n, cx, y, gap, s) {
    const g = el("g", {}, parent);
    const cor = lin(svg, id + "-hg", 0, -36, 0, 32, [[0, "#ff7ab0"], [0.5, "#ff1f6e"], [1, "#a3085a"]]);
    const itens = [];
    for (let i = 0; i < n; i++) {
      const c = el("g", { opacity: 0 }, g);
      const inteiro = el("path", { d: "M 0 32 C -54 2, -48 -36, -19 -36 C -9 -36, -3 -30, 0 -21 C 3 -30, 9 -36, 19 -36 C 48 -36, 54 2, 0 32 Z", fill: cor }, c);
      const e = el("g", {}, c);
      el("path", { d: CORACAO_E, fill: "#ffd3e4", transform: "translate(-2 -3)" }, e);
      el("path", { d: CORACAO_E, fill: cor }, e);
      pill(e, -22, -19, 17, 7, -28, "#fff0f6", 0.95);
      const d = el("g", {}, c);
      el("path", { d: CORACAO_D, fill: "#ffd3e4", transform: "translate(2 -3)" }, d);
      el("path", { d: CORACAO_D, fill: cor }, d);
      el("circle", { cx: 24, cy: 0, r: 3, fill: "#a3085a" }, d);
      itens.push({ c, e, d, inteiro, x: cx + (i - (n - 1) / 2) * gap, y });
    }
    return {
      g,
      /* escala, deslocamento da quebra (0 = inteiro), queda e opacidade */
      set(i, k, quebra, queda, op) {
        const I = itens[i];
        I.c.setAttribute("opacity", op == null ? (k > 0.001 ? 1 : 0) : op);
        I.c.setAttribute("transform", `translate(${I.x} ${(I.y + (queda || 0)).toFixed(1)}) scale(${(k * s).toFixed(3)})`);
        const q = quebra || 0;
        I.inteiro.setAttribute("opacity", q > 0 ? 0 : 1);
        I.e.setAttribute("transform", `translate(${(-q * 24).toFixed(1)} ${(q * 6).toFixed(1)}) rotate(${(-q * 34).toFixed(1)})`);
        I.d.setAttribute("transform", `translate(${(q * 24).toFixed(1)} ${(q * 12).toFixed(1)}) rotate(${(q * 40).toFixed(1)})`);
      },
    };
  }

  /* ---- fantasminha do gato: a vida que sai ---- */
  function makeGhost(parent, svg, id) {
    const g = el("g", { opacity: 0 }, parent);
    const AUREOLA = el("ellipse", { cx: 0, cy: -118, rx: 48, ry: 12, fill: "none", stroke: "#ffe45c", "stroke-width": 9 }, g);
    const asaE = el("path", { d: "M -40 -10 C -96 -40, -130 -28, -132 -2 C -112 -6, -112 8, -94 8 C -82 26, -60 14, -40 10 Z", fill: "#eafcff", opacity: 0.9 }, g);
    const asaD = el("path", { d: "M 40 -10 C 96 -40, 130 -28, 132 -2 C 112 -6, 112 8, 94 8 C 82 26, 60 14, 40 10 Z", fill: "#eafcff", opacity: 0.9 }, g);
    const d = "M 0 -96 C 22 -96, 34 -92, 44 -86 C 54 -100, 64 -112, 74 -116 C 80 -96, 78 -74, 72 -56 C 76 -30, 66 0, 56 28 C 48 52, 40 72, 22 88 C 26 66, 12 62, 4 74 C -6 62, -18 64, -22 80 C -40 64, -52 44, -58 22 C -66 -4, -76 -30, -72 -56 C -78 -74, -80 -96, -74 -116 C -64 -112, -54 -100, -44 -86 C -34 -92, -22 -96, 0 -96 Z";
    const corpo = part(g, svg, id + "-c", d, { fill: lin(svg, id + "-g", 0, -110, 0, 88, [[0, "#ffffff"], [0.55, "#bdf6ff"], [1, "#4fd8ff"]]), rim: "#ffffff", rimX: 3, rimY: -3 });
    el("path", { d: "M -80 30 C -30 64, 30 64, 80 20 L 80 110 L -80 110 Z", fill: "#32b4f0", opacity: 0.55 }, corpo.detalhe);
    pill(corpo.detalhe, -34, -80, 26, 8, -20, "#fff", 1);
    const olhos = el("g", { fill: "none", stroke: "#1a2fa8", "stroke-width": 8, "stroke-linecap": "round" }, g);
    el("path", { d: "M -42 -44 Q -28 -60 -14 -44" }, olhos);
    el("path", { d: "M 14 -44 Q 28 -60 42 -44" }, olhos);
    el("path", { d: "M -12 -20 Q 0 -8 12 -20", stroke: "#1a2fa8", "stroke-width": 6 }, olhos);
    el("circle", { cx: -50, cy: -22, r: 9, fill: "#ff8fc0", opacity: 0.8 }, g);
    el("circle", { cx: 50, cy: -22, r: 9, fill: "#ff8fc0", opacity: 0.8 }, g);
    return {
      g,
      render(x, y, rot, s, op, bate) {
        g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})`);
        g.setAttribute("opacity", op.toFixed(3));
        asaE.setAttribute("transform", `rotate(${(bate * 22).toFixed(1)} -40 0)`);
        asaD.setAttribute("transform", `rotate(${(-bate * 22).toFixed(1)} 40 0)`);
        AUREOLA.setAttribute("cy", (-118 + 3 * bate).toFixed(1));
      },
    };
  }

  /* ---- telhado: fileiras de telhas sobrepostas, de baixo para cima ---- */
  function telhas(parent, x0, x1, y0, y1, h, cores, brilho, seed, op) {
    const g = el("g", { opacity: op == null ? 1 : op }, parent);
    const R = rng(seed);
    const w = h * 1.5;
    const linhas = Math.ceil((y1 - y0) / h) + 1;
    for (let l = linhas; l >= 0; l--) {
      const y = y0 + l * h;
      for (let x = x0 - (l % 2) * (w / 2); x < x1 + w; x += w) {
        const c = cores[Math.min(cores.length - 1, Math.floor((l / linhas) * cores.length * 0.75 + R() * cores.length * 0.3))];
        const a = h * 1.34;
        const d = `M ${x + 2} ${y} L ${x + w - 2} ${y} L ${x + w - 2} ${y + a * 0.5} C ${x + w - 2} ${y + a * 1.05}, ${x + 2} ${y + a * 1.05}, ${x + 2} ${y + a * 0.5} Z`;
        el("path", { d, fill: cores[cores.length - 1], transform: "translate(0,5)" }, g);
        el("path", { d, fill: c }, g);
        if (R() < 0.55) pill(g, x + w * (0.3 + R() * 0.4), y + a * 0.62, w * 0.34, 4.5, 0, brilho, 0.55);
        if (R() < 0.2) el("circle", { cx: x + w * 0.5, cy: y + a * 0.3, r: 3, fill: brilho, opacity: 0.5 }, g);
      }
    }
    return g;
  }

  /* ---- cidade ao longe: prédios arredondados com janelas acesas ---- */
  function cidade(parent, y, n, cor, corTopo, corJanela, seed, alt) {
    const g = el("g", {}, parent);
    const R = rng(seed);
    let x = -80;
    while (x < 2000) {
      const w = 90 + R() * 140;
      const h = alt * (0.5 + R() * 0.8);
      el("rect", { x, y: y - h, width: w, height: h + 400, rx: 10, fill: cor }, g);
      el("rect", { x: x + w - 12, y: y - h + 6, width: 8, height: h + 400, rx: 4, fill: corTopo, opacity: 0.6 }, g);
      const col = Math.floor(w / 28);
      for (let cx = 0; cx < col; cx++) {
        for (let cy = 0; cy < Math.floor(h / 36); cy++) {
          if (R() < n) el("rect", { x: x + 12 + cx * 26, y: y - h + 14 + cy * 36, width: 12, height: 18, rx: 3, fill: corJanela, opacity: 0.55 + R() * 0.45 }, g);
        }
      }
      if (R() < 0.4) {
        el("rect", { x: x + w * 0.5 - 2, y: y - h - 50, width: 4, height: 54, rx: 2, fill: cor }, g);
        el("circle", { cx: x + w * 0.5, cy: y - h - 52, r: 5, fill: corJanela }, g);
      }
      x += w + R() * 10;
    }
    return g;
  }

  return { makeCat, makeStar, makePuffs, makeHearts, makeGhost, telhas, cidade, GATO, GATO_SOMBRA };
})();
