/* revisão: sete janelas, uma por mundo já visitado; cada uma acende quando a voz nomeia */
const W = c.mundo("noite", { lua: 1720, alto: false });
c.camera({ cy: 620, z: [[448.4, 1.04], [460.3, 1.0, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 960, 640, 448.4, 0.8);
const J = [
  [450.89, "DESCULPA", ["#ad2088", "#e860b8"]],
  [452.57, "COMPARAR", ["#2a042f", "#e89453"]],
  [453.53, "SIM FORÇADO", ["#f7ed31", "#96c109"]],
  [454.97, "VOZ CRUEL", ["#000220", "#362093"]],
  [456.01, "PROMESSAS", ["#fcd41c", "#a8430c"]],
  [457.37, "EVITAR", ["#00042a", "#296f5c"]],
  [458.33, "APROVAÇÃO", ["#0f0337", "#31a0cc"]],
];
J.forEach((q, i) => {
  const g0 = el("g", {}, c.ator);
  const jan = P.janela(g0, q[2], { w: 200, h: 240, moldura: "#fff6b0" });
  const n = P.palavra(g0, String(i + 1), { size: 110, sombra: "#0d0a52" });
  const x = 200 + i * 253;
  c.pop(g0, x, 196, { em: q[0] - 0.05, s: 1, d: 0.26, bob: 3 });
  const nm = P.palavra(c.ator, q[1], { size: 32, sombra: "#0d0a52", prof: 3 });
  c.pop(nm, x, 356, { em: q[0], s: 1 });
  const fio = el("path", { d: `M ${x} 376 L 960 ${600 + (i % 2) * 20}`, stroke: "#ffe14a", "stroke-width": 5, "stroke-linecap": "round", opacity: 0, pathLength: 1 }, c.W.near);
  q.fio = fio;
});
const g = c.heroi();
const h = humor([[448.4, "normal"], [449.3, "sorriso"], [454.97, "normal"], [459, "orgulho"]]);
const lk = lane([[450.89, -1], [459, 1, "none"]]);
return (T) => {
  ab(T);
  J.forEach((q) => {
    const a = Math.min(1, Math.max(0, (T - q[0]) / 0.25));
    q.fio.setAttribute("opacity", a * 0.8);
    q.fio.setAttribute("stroke-dasharray", `${a.toFixed(3)} 1.1`);
  });
  const S = 0.84;
  g.pose({ T, x: 960, y: CH - 256 * S + 20, s: S, chao: CH + 20, ...h(T), look: T < 450.8 ? [0.1, -0.5] : [lk(T), -0.7], mao: GESTO.repouso, semGotas: true });
};
