/* contagem: sete gotas, sete poças, sete números; depois, um visto de ouro para cada */
const W = c.mundo("noite", { lua: 1720, alto: false });
c.camera({ cy: 800, z: [[20.32, 1.0], [27.36, 1.05, "power1.inOut"]] });
const CH = W.chao;
const S = 0.98;
for (let i = 0; i < 7; i++) {
  const x = 590 + i * 172;
  const yy = CH + 56 + (i % 2) * 14;
  const em = 21.05 + i * 0.25;
  const pc = P.poca(c.ator);
  const t0 = c.gota(x, -40, yy, em, { s: 1.5 });
  c.trilha(pc, { x, y: yy, s: lane([[t0, 0], [t0 + 0.26, 0.82, "back.out(2.4)"]]), o: (T) => (T >= t0 ? 1 : 0) });
  const nr = P.palavra(c.ator, String(i + 1), { size: 92 });
  c.pop(nr, x, yy - 96, { em: t0 + 0.02, s: 1, bob: 3 });
  const vs = P.visto(c.ator);
  c.pop(vs, x + 4, yy - 192, { em: 25.2 + i * 0.1, s: 0.86, bob: 4 });
}
const g = c.heroi();
const h = humor([[20.32, "normal"], [21.1, "surpreso"], [22.88, "normal"], [25.2, "sorriso"]]);
const m = gestos([[20.32, "repouso"], [21.2, "pega"], [25.3, "aponta"]]);
return (T) => {
  g.pose({ T, x: 300, y: CH - g.ALT * S, s: S, chao: CH + 10, ...h(T), mao: m(T), look: [0.95, T < 25 ? 0.35 : -0.2], semGotas: true });
};
