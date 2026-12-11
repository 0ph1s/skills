/* cada promessa quebrada é um voto: os papéis caem na urna, o cérebro conta. Quinta rachadura */
const W = c.mundo("quarto", { janela: 1160 });
c.camera({ cy: 700, z: [[300.34, 1.0], [310.41, 1.06, "power1.inOut"]] });
const CH = W.chao;
const ur = P.urna(c.ator);
ur.setAttribute("transform", `translate(1000 ${CH - 80}) scale(1.05)`);
[305.45, 305.93, 306.57, 307.13, 307.69].forEach((em, i) => {
  const v = el("g", {}, c.ator);
  const pp = P.papel(v, { w: 120, h: 80 });
  const t = P.xis(v);
  t.setAttribute("transform", "scale(0.5)");
  c.trilha(v, { x: 1000 + (i % 2 ? 18 : -18), y: lane([[em, -120], [em + 0.42, CH - 230, "power2.in"]]), r: lane([[em, 30 - i * 14], [em + 0.42, 2]]), s: 1, o: (T) => (T >= em && T < em + 0.42 ? 1 : 0) });
});
const b = c.cerebro();
const hB = humor([[302.5, "decidido"], [308.5, "bravo"]]);
const entra = lane([[302.3, 2400], [303.0, 1550, "back.out(1.4)"]]);
const pr = P.prancheta(c.ator);
const g = c.heroi();
const h = humor([[300.34, "sorriso"], [302.5, "normal"], [305.45, "chateado"], [308.25, "triste"], [309.0, "medo"], [309.5, "triste"]]);
const m = gestos([[300.34, "ombros"], [302.3, "repouso"], [308.4, "peito"]]);
const q = lane([[309, 0], [309.08, 1], [309.5, 0, "power2.out"]]);
return (T) => {
  const S = 1.0;
  g.pose({ T, x: 460, y: CH - 256 * S, s: S, sy: 1 - 0.14 * q(T), sx: 1 + 0.1 * q(T), chao: CH, ...h(T), mao: m(T), look: T < 302.4 ? [0, -0.1] : [0.9, -0.2] });
  b.pose({ T, x: entra(T), y: CH - 240, s: 1.0, chao: CH, ...hB(T), look: [-0.9, 0.1], maoE: [-170, 30], maoD: [90 + 6 * Math.sin(T * 14), 90] });
  const me = b.maoCenaE;
  pr.setAttribute("transform", `translate(${(me[0] - 30).toFixed(1)} ${(me[1] - 20).toFixed(1)}) rotate(-8) scale(0.9)`);
};
