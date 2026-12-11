/* a boa notícia: amanhece, a poça encolhe e as gotas voltam a subir */
const W = c.mundo("vale", { alto: false });
c.camera({ cy: 760, z: [[27.36, 1.0], [34.64, 1.07, "power1.inOut"]] });
const CH = W.chao;
const S = 1.22;
const X = 960;
const yb = CH - 256 * S;
const pc = P.poca(c.ator);
c.trilha(pc, { x: X - 40, y: CH + 66, sx: lane([[27.36, 3.8], [30.2, 3.8], [33.8, 0.2, "power1.inOut"]]), sy: lane([[27.36, 2.2], [30.2, 2.2], [33.8, 0.2, "power1.inOut"]]), o: lane([[33.6, 1], [33.85, 0]]) });
const alvo = [X - 104 * S, yb + 70 * S];
for (let i = 0; i < 12; i++) {
  const d = gotaDesenho(c.ator, 1.5);
  const em = 30.3 + i * 0.27;
  c.voa(d, [X - 300 + i * 46, CH + 60], alvo, { em, ate: em + 0.7, ease: "power2.in", arco: 60 + (i % 3) * 30, some: em + 0.7, s: [1, 0.5] });
}
const g = c.heroi();
const h = humor([[27.36, "normal"], [28.0, "sorriso"], [30.56, "surpreso"], [32.4, "feliz"]]);
const m = gestos([[27.36, "repouso"], [30.6, "peito"], [32.5, "cima"]]);
const cob = cobre(c, X - 120, yb + 90, 33.9, 34.64);
return (T) => {
  g.pose({ T, x: X, y: yb, s: S, chao: CH, ...h(T), mao: m(T), look: [0.0, T < 30 ? -0.5 : 0.8], semGotas: true });
  cob(T);
};
