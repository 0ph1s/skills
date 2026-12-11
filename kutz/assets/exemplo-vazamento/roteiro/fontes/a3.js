/* a piada: ele dá de ombros, e atrás dele a poça virou um lago */
const W = c.mundo("noite", { lua: 420, alto: false });
c.camera({ cy: 800, x: [[15.52, -230], [17.7, -230], [18.8, 250, "power2.inOut"]], z: [[15.52, 1.05], [20.32, 1.0, "power1.inOut"]] });
const CH = W.chao;
const S = 1.2;
const X = 1210;
const lago = P.poca(c.ator);
c.trilha(lago, { x: 640, y: CH + 48, sx: lane([[15.52, 1.6], [20.32, 6.8, "power1.in"]]), sy: lane([[15.52, 1.4], [20.32, 3.2, "power1.in"]]) });
[15.7, 16.3, 16.9, 17.5, 18.0, 18.5, 19.0, 19.5].forEach((em, i) => c.gota(X - 125 - (i % 3) * 16, CH - 230, CH + 34, em, { s: 1.5 }));
const g = c.heroi();
const h = humor([[15.52, "sorriso"], [16.3, "feliz"], [17.9, "sorriso"]]);
const m = gestos([[15.52, "repouso"], [16.0, "ombros"], [18.0, "quadril"]]);
return (T) => {
  g.pose({ T, x: X, y: CH - g.ALT * S, s: S, chao: CH, ...h(T), mao: m(T), rot: 2.5 * Math.sin(T * 1.7), look: [0.5, -0.1] });
};
