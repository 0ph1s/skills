/* reputação: ele constrói, tijolo por tijolo, um muro que só ele sabe que existe */
const W = c.mundo("ciano", { seed: 3 });
c.camera({ cy: 820, z: [[44.32, 1.0], [50.4, 1.07, "power1.inOut"]], x: [[44.32, 80], [50.4, -40, "power1.inOut"]] });
const CH = W.chao;
const S = 1.08;
const X = 500;
const muro = [[960, 0], [1150, 0], [1340, 0], [1530, 0], [1055, 1], [1245, 1], [1435, 1], [1150, 2], [1340, 2], [1245, 3]];
const tempos = [44.5, 45.0, 45.4, 45.9, 46.4, 46.9, 47.3, 47.9, 48.4, 49.2];
muro.forEach((q, i) => {
  const b = P.tijolo(c.ator, "", { w: 186 });
  c.cai(b, q[0], CH - 26 - q[1] * 78, { em: tempos[i], d: 0.26, alto: 500, s: 1 });
});
const g = c.heroi();
const h = humor([[44.32, "decidido"], [47.6, "orgulho"], [49.4, "sorriso"]]);
const m = gestos([[44.32, "pega"], [47.6, "aponta"], [49.3, "quadril"]]);
return (T) => {
  g.pose({ T, x: X, y: CH - g.ALT * S - Math.abs(Math.sin(T * 5)) * 5, s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, -0.35], semGotas: true });
};
