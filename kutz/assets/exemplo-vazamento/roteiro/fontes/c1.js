/* confiança não é personalidade: a festeira e o tímido têm o mesmo tanto de líquido */
const W = c.mundo("ciano");
c.camera({ cy: 820, z: [[34.64, 1.04], [44.32, 1.0, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 960, 620, 34.64, 0.7);
const ext = c.outro({ forma: "largo", liq: "rosa", nivel: 0.8 });
const tim = c.outro({ forma: "alto", liq: "azul", nivel: 0.8 });
const g = c.heroi();
const h = humor([[34.64, "normal"], [35.2, "falando"], [36.2, "decidido"]]);
const m = gestos([[34.64, "repouso"], [37.5, "aberto"], [39.5, "repouso"]]);
const he = humor([[40.6, "feliz"]]);
const xH = lane([[34.64, 380], [36.7, 960, "power1.out"]]);
const ht = humor([[42.5, "timido"], [43.7, "sorriso"]]);
const yE = lane([[40.56, -500], [40.95, CH - 256 * 1.02, "power2.in"]]);
const yT = lane([[42.4, 1500], [42.9, CH - 256 * 0.98, "back.out(1.4)"]]);
const conf = el("g", {}, c.ator);
const R = rng(5);
const pedacos = [];
for (let i = 0; i < 26; i++) pedacos.push({ n: el("rect", { width: 16, height: 26, rx: 4, x: -8, y: -13, fill: ["#ff4fb0", "#ffe45c", "#7df0ff", "#ffffff"][i % 4] }, conf), x: R() * 620 + 140, v: 300 + R() * 300, f: 4 + R() * 7, d: R() });
return (T) => {
  ab(T);
  const dEx = T > 40.95;
  const entra = T < 36.6;
  const ph = T * 7;
  g.pose({ T, x: xH(T), y: CH - 256 * 1.05 - (entra ? Math.abs(Math.sin(ph)) * 7 : 0), s: 1.05, chao: CH, passo: entra ? ph : undefined, passada: entra ? 38 : 0, ...h(T), mao: m(T), look: [T < 40.5 ? 0.1 : T < 42.4 ? -0.9 : 0.9, -0.1], semGotas: true });
  if (T > 40.5) ext.pose({ T, x: 430 + (dEx ? 16 * Math.sin(T * 6) : 0), y: yE(T) - (dEx ? Math.abs(Math.sin(T * 6)) * 26 : 0), s: 1.02, rot: dEx ? 6 * Math.sin(T * 6) : 0, chao: dEx ? CH : null, ...he(T), mao: GESTO.cima, look: [0.5, -0.2] });
  else ext.pose({ T, x: 430, y: -900, s: 1.02 });
  if (T > 42.4) tim.pose({ T, x: 1500, y: yT(T), s: 0.98, chao: CH, ...ht(T), mao: GESTO.peito, look: [-0.8, 0.4] });
  else tim.pose({ T, x: 1500, y: 1700, s: 0.98 });
  pedacos.forEach((Q) => {
    const a = T - 41 - Q.d * 1.5;
    Q.n.setAttribute("opacity", a > 0 ? 1 : 0);
    if (a > 0) Q.n.setAttribute("transform", `translate(${(Q.x + 16 * Math.sin(a * Q.f)).toFixed(1)} ${(-30 + Q.v * a).toFixed(1)}) rotate(${(a * 240 * (Q.d - 0.5)).toFixed(1)})`);
  });
};
