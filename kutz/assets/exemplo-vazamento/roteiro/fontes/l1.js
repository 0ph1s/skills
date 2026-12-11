/* sete chaves de uma vez: não dá. Escolhe um número, e os outros caem. Comece hoje */
const W = c.mundo("vale", { sol: 1300 });
c.camera({ cy: 760, z: [[497.14, 1.0], [506.74, 1.06, "power1.inOut"]] });
const CH = W.chao;
const S = 0.9;
const X = 960;
const y0 = CH - 256 * S;
/* as sete chaves nos braços */
const chaves = [];
for (let i = 0; i < 7; i++) {
  const k = P.chave(c.ator);
  chaves.push({ k, i, a: -70 + i * 23 });
}
const nums = [];
for (let i = 0; i < 7; i++) {
  const nn = P.palavra(c.ator, String(i + 1), { size: i === 2 ? 170 : 120 });
  nums.push({ nn, x: 300 + i * 220, em: 502.3 + i * 0.05 });
}
const g = c.heroi();
const h = humor([[497.14, "normal"], [498.26, "decidido"], [499.38, "medo"], [500.82, "grito"], [501.6, "triste"], [502.82, "surpreso"], [503.5, "sorriso"], [505.54, "feliz"]]);
const m = gestos([[497.14, "repouso"], [498.26, "frente"], [500.9, "cima"], [501.8, "repouso"], [503.4, "aponta"], [505, "cima"]]);
const bal = lane([[498.9, 0], [500.82, 1, "power2.in"], [501.1, 0, "power2.out"]]);
return (T) => {
  const ba = bal(T);
  const v = Math.sin(T * 11);
  g.pose({ T, x: X + ba * 30 * v, y: y0, s: S, rot: ba * 14 * v, chao: CH, ...h(T), mao: m(T), look: T < 502.8 ? [0, -0.7] : T < 504 ? [-0.3, -0.4] : [0, -0.2], semGotas: true });
  chaves.forEach((Q) => {
    const em = 498.3 + Q.i * 0.09;
    if (T < em) { Q.k.setAttribute("display", "none"); return; }
    const voa = T > 500.82 ? T - 500.82 : 0;
    Q.k.setAttribute("display", voa > 1 ? "none" : "inline");
    const u = Math.min(1, (T - em) / 0.25);
    const r = ((Q.a + ba * 10 * v) * Math.PI) / 180;
    const px = X + Math.sin(r) * 260 * S * 0.6 + ba * 30 * v + (Q.i - 3) * voa * 620;
    const py = y0 - 130 * S - Math.cos(r) * 110 * S + voa * voa * 1500 - voa * 300;
    Q.k.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(Q.a + voa * 360).toFixed(1)}) scale(${(u * 1.2).toFixed(2)})`);
  });
  nums.forEach((Q, i) => {
    const a = T - Q.em;
    if (a < 0) { Q.nn.setAttribute("display", "none"); return; }
    const sai = i === 2 ? 0 : Math.max(0, T - 503.86);
    Q.nn.setAttribute("display", sai > 0.8 || T > 504.8 ? "none" : "inline");
    const e = Math.min(1, a / 0.2);
    Q.nn.setAttribute("transform", `translate(${Q.x} ${(310 + sai * sai * 1800).toFixed(1)}) rotate(${(sai * 120 * (i % 2 ? 1 : -1)).toFixed(1)}) scale(${e.toFixed(2)})`);
  });
};
