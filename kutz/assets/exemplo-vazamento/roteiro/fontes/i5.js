/* ainda com medo, mas juntando provas: as moedas pulam para o pote. Sexta solda. "E agora." segura o fôlego */
const W = c.mundo("sombria", { seed: 7 });
c.camera({ cy: 680, cx: 700, z: [[392.92, 1.0], [395.2, 1.04, "power1.inOut"], [396, 1.14, "power2.inOut"], [398.6, 1.14], [399.9, 1.36, "power2.in"]] });
const CH = W.chao;
const luz = luzSolucao(c, 700, -160, 392.92, { forca: 0.55 });
const X = 620;
const S = 1.12;
const y0 = CH - 256 * S;
const g = c.heroi();
const h = humor([[392.92, "medo"], [395.4, "surpreso"], [396, "sorriso"], [397.08, "orgulho"], [398.84, "normal"]]);
const m = gestos([[392.92, "peito"], [395.5, "repouso"], [396, "pega"], [398, "quadril"]]);
/* pote de moedas */
const pt = el("g", {}, c.ator);
el("rect", { x: -120, y: -170, width: 240, height: 200, rx: 34, fill: "#7df0d0", opacity: 0.5 }, pt);
el("rect", { x: -92, y: -196, width: 184, height: 36, rx: 12, fill: "#7df0d0" }, pt);
pt.setAttribute("transform", `translate(1180 ${CH})`);
[[396.0, 1110, -12], [396.36, 1180, -18], [396.76, 1250, -12], [397.08, 1140, -66], [397.4, 1220, -68]].forEach((q) => {
  const mo = P.moedaProva(c.ator);
  const yf = CH + q[2] - 28;
  const u = lane([[q[0], 0], [q[0] + 0.34, 1, "power1.in"]]);
  c.trilha(mo, { x: (T) => X + 140 + (q[1] - X - 140) * u(T), y: (T) => 520 + (yf - 520) * u(T) - 180 * Math.sin(u(T) * Math.PI), o: (T) => (T >= q[0] ? 1 : 0), s: 0.9 });
});
const fa = el("g", {}, c.ator);
star4(fa, 0, 0, 90, "#ff8a12");
star4(fa, 0, 0, 58, "#fffbe0");
const fx0 = X + 34 * S;
const fy0 = y0 + 76 * S;
c.trilha(fa, { x: fx0, y: fy0, r: (T) => T * 160, s: lane([[395.4, 0], [395.7, 1.1, "back.out(3)"], [396.3, 0, "power2.in"]]), o: (T) => (T >= 395.4 && T < 396.3 ? 1 : 0) });
/* a gota demora: "E agora." */
c.gota(fx0, fy0, CH + 18, 399.0, { s: 1.8 });
const cob = cobre(c, fx0, CH + 10, 399.2, 399.9);
return (T) => {
  luz(T);
  const treme = T < 395.4 ? 2.5 : 0;
  g.pose({ T, x: X + treme * Math.sin(T * 60), y: y0, s: S, chao: CH, ...h(T), mao: m(T), look: T > 398.6 ? [0, 0.1] : [0.9, -0.05], semGotas: true });
  cob(T);
};
