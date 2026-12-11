/* final: o eu do futuro chega, maior, cheio e todo costurado de ouro, e agradece */
const W = c.mundo("vale", { sol: 960 });
c.camera({ cy: 760, z: [[514.42, 1.0], [521.25, 1.04, "power1.inOut"]] });
const CH = W.chao;
const ESTF = { nivel: 1, abertas: [1, 1, 1, 1, 1, 1, 1], soldas: [1, 1, 1, 1, 1, 1, 1] };
const fut = c.heroi({});
const g = c.heroi();
const hF = humor([[514.42, "sorriso"], [518.9, "feliz"]]);
const h = humor([[514.42, "sorriso"], [516.18, "feliz"], [517.54, "surpreso"], [518.9, "feliz"]]);
const mF = gestos([[514.42, "acena"], [519.2, "aberto"]]);
const m = gestos([[514.42, "repouso"], [516.2, "cima"], [517.4, "repouso"], [518.9, "acena"]]);
const xF = lane([[517.0, 2400], [518.3, 1300, "power3.out"]]);
const R = rng(3);
const est = [];
for (let i = 0; i < 18; i++) est.push({ b: star4(c.ator, 0, 0, 14 + R() * 20, i % 2 ? "#fffbe0" : "#ffe14a"), x: 760 + R() * 900, y: 180 + R() * 420, f: 3 + R() * 4, d: R() * 6 });
const on = lane([[518.9, 0], [519.4, 1]]);
return (T) => {
  const a = on(T);
  est.forEach((Q) => Q.b.setAttribute("transform", `translate(${Q.x} ${(Q.y + 10 * Math.sin(T * 2 + Q.d)).toFixed(1)}) rotate(${(T * 50).toFixed(1)}) scale(${(a * (0.5 + 0.5 * Math.sin(T * Q.f + Q.d))).toFixed(3)})`));
  const Sf = 1.2;
  const fx0 = xF(T);
  fut.root.setAttribute("display", T > 517 ? "inline" : "none");
  fut.pose({ T, x: fx0, y: CH - 256 * Sf, s: Sf, chao: CH, ...hF(T), mao: mF(T), flip: -1, look: [0.9, 0.2], estado: ESTF, semGotas: true, semLuz: T < 517 });
  const S = 1.02;
  g.pose({ T, x: 660, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: T < 517.2 ? [0, 0] : [0.95, -0.3], semGotas: true });
};
