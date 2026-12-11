/* a aldeia: durante quase toda a história, algumas dezenas de pessoas ao redor */
const W = c.mundo("aldeia", {});
c.camera({ cy: 760, z: [[149.14, 1.1], [155.62, 1.0, "power1.inOut"]] });
const CH = W.chao;
[[300, CH - 150, 1.1], [1640, CH - 160, 1.2], [760, CH - 170, 0.8], [1180, CH - 170, 0.82]].forEach((q) => {
  const b = P.cabana(c.ator);
  b.setAttribute("transform", `translate(${q[0]} ${q[1]}) scale(${q[2]})`);
});
const R = rng(12);
const liqs = ["rosa", "verde", "azul", "roxo"];
const formas = ["alto", "largo"];
const gente = [];
for (let i = 0; i < 26; i++) {
  const pai = el("g", {}, c.ator);
  const prof = R();
  const s = 0.2 + prof * 0.2;
  const x = 90 + R() * 1740;
  const y = CH + prof * 90 - 40;
  const v = c.outro({ pai, forma: formas[i % 2], liq: liqs[i % 4], nivel: 0.6 + R() * 0.3 });
  v.pose({ T: 149, x, y: y - 256 * s, s, chao: y, boca: 0.8, lid: 0.12, look: [R() - 0.5, 0], semPiscar: true });
  gente.push({ pai, em: 149.2 + (i % 13) * 0.17, ph: R() * 6, prof });
}
gente.sort((a, b) => a.prof - b.prof).forEach((G) => c.ator.appendChild(G.pai));
const g = c.heroi();
const h = humor([[149.14, "sorriso"], [152.4, "feliz"]]);
return (T) => {
  gente.forEach((G) => {
    const a = Math.min(1, Math.max(0, (T - G.em) / 0.25));
    const pul = Math.abs(Math.sin(T * 3 + G.ph)) * 5;
    G.pai.setAttribute("opacity", a > 0 ? 1 : 0);
    G.pai.setAttribute("transform", `translate(0 ${((1 - a) * 40 - pul).toFixed(1)})`);
  });
  const S = 0.72;
  g.pose({ T, x: 960, y: CH + 60 - 256 * S, s: S, chao: CH + 60, ...h(T), look: [Math.sin(T * 0.9) * 0.8, 0], semGotas: true });
};
