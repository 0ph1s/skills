/* o mesmo close do começo, agora com sete fios de ouro. A rolha sai e as gotas entram: gota a gota */
c.mundo("vale", { alto: false, sol: 1500 });
c.camera({ cx: 640, cy: 420, z: [[488.42, 1.16], [497.14, 1.0, "power1.inOut"]] });
const g = c.heroi();
const h = humor([[488.42, "normal"], [490.82, "surpreso"], [491.6, "sorriso"], [494.5, "feliz"]]);
const m = gestos([[488.42, "repouso"], [494.6, "peito"]]);
const rol = lane([[490.82, 0], [491.12, 400, "power2.out"]]);
const cork = lane([[490.82, 0], [491.12, 1]]);
/* gotas caindo pela boca do frasco, cada vez mais */
const X = 640;
const Y0 = 440;
const S = 2.2;
const boca = Y0 - 176 * S;
const n = [491.3, 492.0, 492.6, 493.2, 493.7, 494.2, 494.5, 494.75, 495.06, 495.3, 495.55, 495.8, 496.05, 496.3, 496.55, 496.8];
n.forEach((em) => c.gota(X, -60, boca + 120, em, { s: 2.2, respinga: false }));
return (T) => {
  g.pose({ T, x: X, y: Y0, s: S, chao: 1000, ...h(T), mao: m(T), look: [0, -0.9], semGotas: true, rolha: rol(T) });
};
