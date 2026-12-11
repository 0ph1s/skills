/* o melhor dia deles num celular enorme, contra a sua terça-feira comum. Racha de novo em 168 s */
const W = c.mundo("teatro", { semPlateia: true });
c.camera({ cy: 700, z: [[162.74, 1.0], [169.86, 1.08, "power1.inOut"]] });
const CH = W.chao;
Mundos.moldura(c, "#14021e", "#1c0326", "#470724", { alto: false });
/* telefone grande como janela do outro mundo */
const F = P.fone(c.ator, { w: 520, h: 820, tela: "#ffb03a", casca: "#14021e", rim: "#ffc98a" });
F.setAttribute("transform", `translate(480 500) rotate(-3)`);
el("rect", { x: -248, y: -388, width: 496, height: 776, rx: 34, fill: lin(c.fg, c.id + "-tl", 0, -388, 0, 388, [[0, "#fff7b0"], [0.5, "#ffb03a"], [1, "#e8453c"]]) }, F.tela);
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * 6.283;
  el("path", { d: `M 0 -40 L ${Math.cos(a - 0.1) * 500} ${-40 + Math.sin(a - 0.1) * 500} L ${Math.cos(a + 0.1) * 500} ${-40 + Math.sin(a + 0.1) * 500} Z`, fill: "#fffbd0", opacity: 0.35 }, F.tela);
}
const cp = el("clipPath", { id: c.id + "-fc" }, Art.defsOf(c.fg));
el("rect", { x: -248, y: -388, width: 496, height: 776, rx: 34 }, cp);
F.tela.setAttribute("clip-path", `url(#${c.id}-fc)`);
const v = c.outro({ pai: F.tela, forma: "largo", liq: "rosa", nivel: 0.95, simples: false });
const s2 = [];
for (let i = 0; i < 10; i++) s2.push(star4(F.tela, -200 + (i % 5) * 100, -300 + (i * 67) % 560, 22, i % 2 ? "#fff" : "#ffe45c"));
const hV = humor([[162.74, "feliz"]]);
/* o dia comum: nuvem baixa sobre o bichinho */
const nv = el("g", {}, c.ator);
scallops(nv, [[-120, 10, 56], [-50, -14, 76], [40, -20, 84], [120, 8, 58]], "#470724");
scallops(nv, [[-80, 28, 44], [10, 26, 56], [90, 28, 42]], "#2a042f");
c.trilha(nv, { x: lane([[164.5, 1880], [165.3, 1290, "power3.out"]]), y: 336 });
const g = c.heroi();
const h = humor([[162.74, "normal"], [164.5, "chateado"], [166.8, "triste"], [168.0, "medo"], [168.6, "triste"]]);
const m = gestos([[162.74, "repouso"], [166.8, "peito"]]);
const q = lane([[168, 0], [168.08, 1], [168.5, 0, "power2.out"]]);
return (T) => {
  v.pose({ T, x: Math.sin(T * 2) * 10, y: 60 - Math.abs(Math.sin(T * 4)) * 26, s: 1.0, chao: 320, boca: 1, feliz: 1, abre: 0.3, rubor: 0.9, mao: GESTO.cima, rot: Math.sin(T * 4) * 5, look: [0, 0] });
  s2.forEach((B, i) => B.setAttribute("opacity", 0.5 + 0.5 * Math.sin(T * 5 + i)));
  const S = 1.04;
  g.pose({ T, x: 1290, y: CH - 256 * S, s: S, sy: 1 - 0.14 * q(T), sx: 1 + 0.1 * q(T), chao: CH, ...h(T), mao: m(T), look: [-0.9, -0.3] });
};
