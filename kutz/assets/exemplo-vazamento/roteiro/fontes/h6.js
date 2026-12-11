/* de novo e de novo: o muro da reputação volta, agora maior, e a quinta solda. Pingo para o capítulo 6 */
const W = c.mundo("quarto", { janela: -1000 });
c.camera({ cy: 680, z: [[341.37, 1.0], [345.4, 1.04, "power1.inOut"], [346.2, 1.1, "power2.inOut"], [348.6, 1.1], [349.32, 1.24, "power2.in"]] });
const CH = W.chao;
const luz = luzSolucao(c, 480, -140, 341.37, { forca: 0.6 });
const muro = [];
for (let r = 0; r < 6; r++) for (let k = 0; k < 6 - (r > 3 ? r - 3 : 0); k++) muro.push([820 + k * 190 + (r % 2) * 95, r]);
const passo = (347.2 - 341.5) / muro.length;
muro.forEach((q, i) => {
  const b = P.tijolo(c.ator, "", { w: 186 });
  c.cai(b, q[0], CH - 26 - q[1] * 78, { em: 341.5 + i * passo, d: 0.22, alto: 420, s: 1 });
});
const S = 1.1;
const X = 400;
const y0 = CH - 256 * S;
const g = c.heroi();
const h = humor([[341.37, "decidido"], [343.37, "normal"], [345.61, "orgulho"], [347.4, "feliz"]]);
const m = gestos([[341.37, "pega"], [345.6, "quadril"], [347.4, "cima"]]);
const fa = el("g", {}, c.ator);
star4(fa, 0, 0, 90, "#ff8a12");
star4(fa, 0, 0, 58, "#fffbe0");
const fx0 = X - 138 * S + 30;
const fy0 = y0 + 20 * S;
c.trilha(fa, { x: fx0, y: fy0, r: (T) => T * 160, s: lane([[345.61, 0], [345.9, 1.1, "back.out(3)"], [346.5, 0, "power2.in"]]), o: (T) => (T >= 345.61 && T < 346.5 ? 1 : 0) });
c.gota(fx0, fy0, CH + 18, 348.15, { s: 1.7 });
const cob = cobre(c, fx0, CH + 10, 348.6, 349.32);
return (T) => {
  luz(T);
  const martelo = T < 345.6 ? Math.abs(Math.sin(T * 7)) * 8 : 0;
  g.pose({ T, x: X, y: y0 - martelo, s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, -0.3], semGotas: true });
  cob(T);
};
