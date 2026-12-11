/* plano aberto: ele anda e cada hábito pequeno deixa um balão e uma poça para trás */
const W = c.mundo("noite", { lua: 1380 });
c.camera({ cy: 800, z: [[6.08, 1.0], [15.52, 1.05, "power1.inOut"]] });
const CH = W.chao;
const S = 0.86;
const xL = lane([[6.08, 170], [15.52, 1450, "none"]]);
const marca = [[8.4, "DESCULPA"], [10.0, "TÁ BOM"], [11.76, "PROMESSA"]];
marca.forEach(([em, txt], i) => {
  const x = xL(em);
  const pc = P.poca(c.ator);
  c.trilha(pc, { x: x - 40, y: CH + 22, s: lane([[em + 0.3, 0], [em + 0.6, 0.85 + i * 0.1, "back.out(2)"]]), o: (T) => (T > em + 0.3 ? 1 : 0) });
  c.gota(x - 40, CH - 170, CH + 22, em + 0.02, { s: 1.2 });
  const b = P.balao(c.ator, txt, { size: 52, cor: "#fff4c2" });
  c.pop(b, x, i === 1 ? 180 : 340, { em, s: 1, r: i % 2 ? 4 : -3, bob: 5 });
});
/* a promessa quebra em silêncio */
const xx = P.xis(c.ator);
c.pop(xx, xL(11.76), 340, { em: 13.44, s: 1.5 });
const g = c.heroi();
const h = humor([[6.08, "sorriso"], [8.4, "falando"], [8.95, "sorriso"], [10.0, "falando"], [10.55, "sorriso"], [11.76, "falando"], [12.4, "normal"], [13.44, "chateado"], [14.3, "sorriso"]]);
return (T) => {
  const ph = (T - 6) * 7.4;
  g.pose({ T, x: xL(T), y: CH - g.ALT * S - Math.abs(Math.sin(ph)) * 7, s: S, rot: Math.sin(ph) * 2, chao: CH, passo: ph, passada: 36, ...h(T), look: [0.8, -0.05], semGotas: true });
};
