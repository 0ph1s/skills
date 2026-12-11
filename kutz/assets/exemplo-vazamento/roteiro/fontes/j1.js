/* 7: o que todo mundo deixa passar. Holofote, e em volta dele um círculo de frascos que julgam */
const W = c.mundo("profundo", { holo: 980 });
c.camera({ cy: 700, z: [[399.9, 1.0], [407.8, 1.08, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 980, 640, 399.9, 0.9);
const liqs = ["rosa", "verde", "azul", "roxo"];
const gente = [];
[[150, 0.62], [380, 0.5], [1600, 0.5], [1810, 0.62], [620, 0.38], [1360, 0.38]].forEach((q, i) => {
  const pai = el("g", {}, c.ator);
  const v = c.outro({ pai, forma: i % 2 ? "alto" : "largo", liq: liqs[i % 4], nivel: 0.86 });
  gente.push({ pai, v, x: q[0], s: q[1], em: 403.72 + i * 0.22 });
});
const g = c.heroi();
const h = humor([[399.9, "normal"], [401.5, "chateado"], [403.72, "timido"], [405.3, "forcado"], [406.2, "medo"]]);
const m = gestos([[399.9, "repouso"], [403.8, "peito"]]);
const lk = lane([[403.7, 0.1], [404.5, -0.9, "power2.inOut"], [405.5, 0.9, "power2.inOut"], [406.5, -0.8, "power2.inOut"], [407.5, 0.8, "power2.inOut"]]);
return (T) => {
  ab(T);
  gente.forEach((Q) => {
    const a = Math.min(1, Math.max(0, (T - Q.em) / 0.3));
    Q.pai.setAttribute("opacity", a > 0 ? 1 : 0);
    Q.pai.setAttribute("transform", `translate(0 ${((1 - a) * 80).toFixed(1)})`);
    Q.v.pose({ T, x: Q.x, y: CH + 40 - 256 * Q.s, s: Q.s, chao: CH + 40, lid: 0.3, brow: 8, boca: 0, look: [Q.x < 960 ? 0.9 : -0.9, -0.2], flip: Q.x < 960 ? 1 : -1 });
  });
  const S = 1.0;
  g.pose({ T, x: 980, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: T < 403.7 ? [0, 0] : [lk(T), 0], semGotas: true });
};
