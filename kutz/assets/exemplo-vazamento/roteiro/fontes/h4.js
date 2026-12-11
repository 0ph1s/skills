/* fazer as coisas: a prateleira se enche de troféus pequenos, tirados da própria vida */
const W = c.mundo("quarto", { janela: 1160 });
c.camera({ cy: 640, z: [[319.53, 1.0], [328.73, 1.07, "power1.inOut"]] });
const CH = W.chao;
/* prateleira */
const pr = el("g", {}, c.ator);
[420, 680].forEach((y) => {
  el("rect", { x: 720, y, width: 1020, height: 34, rx: 12, fill: "#fae969", transform: "translate(0,-5)" }, pr);
  el("rect", { x: 720, y, width: 1020, height: 34, rx: 12, fill: "#631c07" }, pr);
  [780, 1680].forEach((x) => el("rect", { x: x - 10, y: y + 26, width: 20, height: 46, rx: 8, fill: "#631c07" }, pr));
});
const lugares = [[820, 420], [980, 420], [1140, 420], [1300, 420], [1460, 420], [1620, 420], [820, 680], [980, 680], [1140, 680], [1300, 680], [1460, 680], [1620, 680]];
const tempos = [322.81, 323.21, 323.45, 324.17, 324.6, 324.97, 325.13, 325.93, 326.3, 326.65, 327.29, 327.69];
lugares.forEach((q, i) => {
  const t = i % 3 === 2 ? P.moedaProva(c.ator) : P.trofeu(c.ator);
  c.cai(t, q[0], q[1] - (i % 3 === 2 ? 44 : 84), { em: tempos[i], d: 0.24, alto: 400, s: i % 3 === 2 ? 1 : 0.86 });
});
const g = c.heroi();
const h = humor([[319.53, "normal"], [320.25, "surpreso"], [322.2, "decidido"], [324.2, "sorriso"], [325.93, "orgulho"], [327.7, "feliz"]]);
const m = gestos([[319.53, "repouso"], [322.2, "pega"], [323.5, "aponta"], [325.9, "quadril"]]);
return (T) => {
  const S = 1.14;
  g.pose({ T, x: 390, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, -0.4], semGotas: true });
};
