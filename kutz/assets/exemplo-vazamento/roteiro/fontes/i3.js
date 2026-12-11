/* cada fuga engorda o medo: a fera dobra de tamanho e ele recua. Sexta rachadura */
const W = c.mundo("sombria", { seed: 5 });
c.camera({ cy: 800, z: [[369.56, 1.0], [382.36, 1.08, "power1.inOut"]] });
const CH = W.chao;
c.treme([373.2, 376.7, 380.8], [10, 16, 26]);
const mon = P.monstro(c.ator, c.fg, c.id + "-mo", { c1: "#00121e", c2: "#04354d", rim: "#7df0d0", anel: "#ff3f6e" });
const Sm = lane([[369.56, 0.62], [373.2, 0.62], [373.6, 1.1, "back.out(2)"], [376.7, 1.1], [377.1, 1.72, "back.out(2)"], [380.8, 1.72], [381.3, 2.6, "back.out(1.7)"]]);
const xH = lane([[369.56, 780], [373.2, 780], [373.8, 560, "power2.out"], [376.7, 560], [377.3, 380, "power2.out"], [380.8, 380], [381.4, 230, "power2.out"]]);
const Sh = lane([[369.56, 1.0], [373.2, 1.0], [373.8, 0.9, "back.out(2)"], [376.7, 0.9], [377.3, 0.8, "back.out(2)"], [380.8, 0.8], [381.4, 0.68, "back.out(2)"]]);
const g = c.heroi();
const h = humor([[369.56, "normal"], [371.5, "chateado"], [373.2, "medo"], [375, "triste"], [376.7, "medo"], [377.8, "triste"], [380.8, "grito"]]);
const m = gestos([[369.56, "repouso"], [373.2, "defesa"], [375, "peito"], [380.8, "cabeca"]]);
const q = lane([[373, 0], [373.08, 1], [373.5, 0, "power2.out"]]);
return (T) => {
  const sm = Sm(T);
  const ym = CH - 150 * sm - 30 + 6 * Math.sin(T * 3);
  mon.setAttribute("transform", `translate(${(1420 - (sm - 1) * 120).toFixed(1)} ${ym.toFixed(1)}) scale(${sm.toFixed(3)})`);
  mon.set(T, [-1, 0.2], 0.25 + (sm - 0.6) * 0.3, 22);
  const S = Sh(T);
  g.pose({ T, x: xH(T), y: CH - 256 * S, s: S, sy: 1 - 0.14 * q(T), sx: 1 + 0.1 * q(T), chao: CH, ...h(T), mao: m(T), look: [0.95, -0.2 - (sm - 1) * 0.3] });
};
