/* os dois na mesma linha de partida; a segunda rachadura vira ouro e pinga para o capítulo 3 */
const W = c.mundo("teatro", { semPlateia: true });
c.camera({ cy: 640, cx: 960, z: [[180.18, 1.0], [181.4, 1.14, "power2.inOut"], [185.2, 1.14], [186.09, 1.3, "power2.in"]] });
const CH = W.chao;
Mundos.moldura(c, "#14021e", "#1c0326", "#470724", { alto: false });
const luz = luzSolucao(c, 960, -160, 180.0, { forca: 0.7 });
/* linha de partida */
const ln = el("g", {}, c.W.near);
for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) el("rect", { x: 300 + i * 96, y: CH + 66 + j * 34, width: 96, height: 34, fill: (i + j) % 2 ? "#fff7e0" : "#2a042f" }, ln);
const pas = c.outro({ forma: "redondo", liq: "cinza", nivel: 0.5, simples: false });
const g = c.heroi();
const h = humor([[180.18, "orgulho"], [182.3, "sorriso"], [184.4, "feliz"]]);
const hP = humor([[180.18, "sorriso"], [184.4, "feliz"]]);
const faisca = el("g", {}, c.ator);
star4(faisca, 0, 0, 90, "#ff8a12");
star4(faisca, 0, 0, 58, "#fffbe0");
const S = 1.06;
const X = 1160;
const yb = CH - 256 * S + 40;
const cx = X + 70 * S;
const cy = yb + 100 * S;
c.trilha(faisca, { x: cx, y: cy, r: (T) => T * 160, s: lane([[180.18, 0], [180.5, 1.2, "back.out(3)"], [181.1, 0, "power2.in"]]), o: (T) => (T >= 180.18 && T < 181.1 ? 1 : 0) });
c.gota(cx, cy, CH + 48, 184.8, { s: 1.7 });
const cob = cobre(c, cx, CH + 30, 185.36, 186.09);
return (T) => {
  luz(T);
  pas.pose({ T, x: 720, y: CH + 40 - 256 * 0.92, s: 0.92, chao: CH + 40, ...hP(T), look: [0.9, 0], mao: { e: [-180, 90], d: [240, 40] } });
  g.pose({ T, x: X, y: yb, s: S, chao: CH + 40, ...h(T), look: [-0.9, 0], mao: { e: [-240, 40], d: [180, 90] }, semGotas: true });
  cob(T);
};
