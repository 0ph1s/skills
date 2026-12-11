/* Estrutura de cena para filme longo: tempos absolutos do filme, camadas, câmera e trilhas declarativas.
   Cena.criar é chamado por compositions/<id>.html, que roteiro/construir.py gera. Exige art.js antes. */
window.Cena = (function () {
  const { el, rng, lin, rad, lane, ticks } = Art;
  const OURO = ["#f0701a", "#ffb01f", "#ffe14a", "#fff6b0"];

  function mkTrilha(spec) {
    const o = {};
    Object.keys(spec).forEach((k) => {
      const v = spec[k];
      o[k] = Array.isArray(v) && Array.isArray(v[0]) ? lane(v) : typeof v === "function" ? v : () => v;
    });
    return o;
  }

  function gotaDesenho(parent, s, cores) {
    const C = cores || OURO;
    const g = el("g", {}, parent);
    const q = el("g", { transform: `scale(${s || 1})` }, g);
    el("path", { d: "M 0 -24 C 8 -8, 15 0, 15 9 C 15 18, 8 24, 0 24 C -8 24, -15 18, -15 9 C -15 0, -8 -8, 0 -24 Z", fill: C[1] }, q);
    el("path", { d: "M 0 -18 C 5 -6, 11 1, 11 9 C 11 15, 6 20, 0 20 C -6 20, -11 15, -11 9 C -11 1, -5 -6, 0 -18 Z", fill: C[2] }, q);
    el("ellipse", { cx: -4, cy: 8, rx: 3.2, ry: 5.5, fill: C[3] }, q);
    return g;
  }

  function criar(cfg) {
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
      /* camada com paralaxe: k é o quanto ela acompanha a câmera (0,25 longe, 1 ator, 1,9 moldura) */
      camada(parent, k, opcoes) {
        const g = el("g", opcoes || {}, parent);
        camadas.push({ g, k });
        return g;
      },
      /* camera({z: pista, x: pista, y: pista, cx, cy}) */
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
      /* trilha: g recebe x, y, s, r, o, sx, sy; cada um é valor, pista ou função de T */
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
      /* pop: nasce com mola em o.em, some em o.ate */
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
        const d = o.d || 0.3;
        const fy = lane([[em, y - (o.alto || 760)], [em + d, y, "power2.in"]]);
        const fsy = lane([[em + d, 1], [em + d + 0.06, 0.74, "power2.out"], [em + d + 0.22, 1, "back.out(3)"]]);
        const fsx = lane([[em + d, 1], [em + d + 0.06, 1.2, "power2.out"], [em + d + 0.22, 1, "back.out(3)"]]);
        return c.trilha(g, { x, y: fy, r: o.r || 0, s: o.s == null ? 1 : o.s, sx: fsx, sy: fsy, o: (T) => (T >= em && T < ate ? 1 : 0) });
      },
      /* voa: de a até b, com arco opcional; o.r e o.s são [início, fim] */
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
        const C = o.cores || OURO;
        const g = el("g", {}, o.parent || c.ator);
        const anel = el("ellipse", { cx: x, cy: y, fill: "none", stroke: C[2], opacity: 0 }, g);
        const R = rng(Math.round(x + em * 10));
        const pg = [];
        for (let i = 0; i < 7; i++) pg.push({ n: el("circle", { r: (4 + R() * 6) * s, fill: i % 2 ? C[2] : C[3], opacity: 0 }, g), a: -0.3 - R() * 2.5, v: (150 + R() * 240) * s });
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
        const g = gotaDesenho(o.parent || c.ator, o.s || 1.3, o.cores);
        const d = Math.sqrt((2 * (y1 - y0)) / 1500);
        c.trilha(g, { x, y: (T) => y0 + 750 * (T - em) * (T - em), o: (T) => (T >= em && T < em + d ? 1 : 0) });
        if (o.respinga !== false) c.respingo(x, y1, em + d, o);
        return em + d;
      },
      /* mundo de assets/mundos.js */
      mundo(nome, o) {
        c.W = window.Mundos[nome](c, o || {});
        return c.W;
      },
    };
    /* ordem das camadas: fundo, texto, luz em screen, atores, moldura desfocada e topo */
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

  /* ---------- passagem de capítulo: uma massa cobre a tela e a cena seguinte abre um buraco nela ---------- */
  function borrao(parent, n, seed, cor) {
    const R = rng(seed);
    const itens = [];
    const g = el("g", { fill: cor }, parent);
    for (let i = 0; i < n; i++) itens.push({ c: el("circle", { r: 0 }, g), a: R() * 6.283, d: R(), r: 0.18 + R() * 0.3 });
    return itens;
  }
  /* cobre(c, x, y, t0, t1, {cores}): nasce no ponto e termina de cobrir em t1. Chame o retorno no render da cena */
  function cobre(c, x, y, t0, t1, o) {
    const cores = (o && o.cores) || OURO;
    const g = el("g", { display: "none" }, c.topo);
    const cam = cores.slice(0, 3).map((cor, i) => ({ itens: borrao(g, 16, 30 + i, cor), i }));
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
  /* abre(c, x, y, t0, d, {cores}): começa inteira na cor da massa e abre um buraco irregular a partir do ponto */
  function abre(c, x, y, t0, d, o) {
    const cores = (o && o.cores) || OURO;
    const g = el("g", {}, c.topo);
    const cp = el("clipPath", { id: c.id + "-abre" }, Art.defsOf(c.fg));
    const pa = el("path", { "clip-rule": "evenodd" }, cp);
    const m = el("g", { "clip-path": `url(#${c.id}-abre)` }, g);
    el("rect", { x: -40, y: -40, width: 2000, height: 1160, fill: lin(c.fg, c.id + "-abg", 0, 0, 0, 1080, [[0, cores[2]], [0.55, cores[1]], [1, cores[0]]]) }, m);
    ticks(m, 60, [0, 0, 1920, 1080], { color: cores[3], len: 22, width: 6, angle: 88, opacity: 0.7 }, 12);
    const bordaO = el("path", { fill: "none", stroke: cores[3], "stroke-width": 12 }, g);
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
  /* raios que entram em `em` e giram devagar, na camada lz. Sobre fundo escuro, âmbar puxa para o marrom: passe a cor do mundo, como {cor: "#7a5cff", centro: "#d0a0ff"} */
  function raios(c, x, y, em, o) {
    o = o || {};
    const cor = o.cor || "#ff9a12";
    const g = el("g", { opacity: 0 }, c.lz);
    const rr = el("g", {}, g);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283;
      const w = 0.06 + (i % 3) * 0.02;
      el("path", { d: `M 0 0 L ${Math.cos(a - w) * 2600} ${Math.sin(a - w) * 2600} L ${Math.cos(a + w) * 2600} ${Math.sin(a + w) * 2600} Z`, fill: cor, opacity: o.opacidade || 0.4 }, rr);
    }
    el("circle", { r: 980, fill: rad(c.lz, c.id + "-sol", 0, 0, 980, [[0, o.centro || "#ffe14a", 0.75], [0.4, cor, 0.28], [1, "#ff5a2e", 0]]) }, g);
    const u = lane([[em, 0], [em + 0.5, o.forca || 1, "power2.out"]]);
    return (T) => {
      g.setAttribute("opacity", u(T).toFixed(3));
      g.setAttribute("transform", `translate(${x} ${y})`);
      rr.setAttribute("transform", `rotate(${((T - em) * 7).toFixed(2)})`);
    };
  }

  return { criar, cobre, abre, raios, gotaDesenho, OURO };
})();
