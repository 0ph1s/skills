/* dentro da cabeça: o cérebro olha pelas janelas dos olhos e anota, pergunta por pergunta */
const W = c.mundo("cabeca");
c.camera({ cy: 700, z: [[50.4, 1.1], [52, 1.0, "power2.out"], [59.6, 1.04, "power1.inOut"]] });
const CH = W.chao;
/* janelas dos olhos, com o bichinho visto lá fora */
[[1000, 200], [1500, 190]].forEach((q, i) => {
  const J = el("g", { transform: `translate(${q[0]} ${q[1]})` }, c.W.mid);
  el("circle", { r: 150, fill: "#0e074d" }, J);
  el("circle", { r: 132, fill: lin(c.bg, c.id + "-jl" + i, 0, -132, 0, 132, [[0, "#50ebee"], [1, "#10b5fd"]]) }, J);
  scallops(J, [[-86, 104, 40], [-30, 112, 48], [34, 112, 50], [88, 104, 38]], "#1f7fb8");
  pill(J, -62, -76, 60, 12, -40, "#ffffff", 0.75);
});
const b = c.cerebro();
const pr = P.prancheta(c.ator);
const hL = humor([[50.4, "normal"], [54.3, "decidido"]]);
/* perguntas: cada uma entra, recebe a marca e fica */
const itens = [
  [54.48, 1000, 520, P.balao(c.ator, "PALAVRA", { size: 44, cor: "#fff4c2" }), P.visto(c.ator), 55.5],
  [56.24, 1320, 560, P.escudo(c.ator), P.xis(c.ator), 57.05],
  [57.44, 1610, 540, P.montanha(c.ator), P.xis(c.ator), 59.0],
];
itens.forEach((q) => {
  c.pop(q[3], q[1], q[2], { em: q[0], s: 1.1, bob: 5 });
  c.pop(q[4], q[1] + 60, q[2] - 80, { em: q[5], s: 1.1 });
});
const olho = (T) => (T < 54.2 ? [0.6, -0.9] : T < 56 ? [0.9, -0.2] : T < 57.3 ? [1, 0] : [1, -0.1]);
return (T) => {
  const anota = T > 55.4 && T < 55.7 ? 12 * Math.sin(T * 60) : T > 56.95 && T < 57.25 ? 12 * Math.sin(T * 60) : 0;
  b.pose({ T, x: 450, y: 560, s: 1.75, chao: CH + 10, ...hL(T), look: olho(T), maoE: [-60, 120], maoD: [100 + anota, 100] });
  const m = b.maoCenaE;
  pr.setAttribute("transform", `translate(${m[0].toFixed(1)} ${(m[1] - 40).toFixed(1)}) rotate(-8) scale(1.2)`);
};
