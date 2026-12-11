/* hoje: paredes de cartões subindo, milhares; editados, cheios de brilho, antes do café */
Mundos.ceu(c, [[0, "#2a042f"], [0.55, "#470724"], [1, "#7818d5"]], 1000);
c.camera({ cy: 620, z: [[155.62, 1.06], [162.74, 1.0, "power1.inOut"]] });
const R = rng(9);
const liqs = [["#911f4e", "#ffb03a", "#ffc98a"], ["#7818d5", "#e89453", "#c9a8ff"], ["#470724", "#ff5ab0", "#e89453"]];
function coluna(x, w, seed, velo, k, alt) {
  const g = c.camada(c.bg, k);
  const inner = el("g", {}, g);
  const N = 9;
  const H = w * 1.25;
  [0, 1].forEach((v) => {
    for (let i = 0; i < N; i++) {
      const q = liqs[(i + seed) % 3];
      const ct = P.cartao(inner, { w, h: H - 16, fundo: q[0], a: q[1], b: q[2] });
      ct.setAttribute("transform", `translate(${x} ${(v * N + i) * H})`);
    }
  });
  c.trilha(inner, { y: (T) => -(((T - 155 + seed * 0.37) * velo) % (N * H)) });
  return inner;
}
let k = 0;
for (let i = 0; i < 12; i++) coluna(-60 + i * 180, 150, i, 90 + (i % 3) * 40, 0.3, 0);
for (let i = 0; i < 7; i++) coluna(40 + i * 320, 250, i + 4, 180 + (i % 2) * 70, 0.7, 0);
/* brilho de "editado" nos cartões */
const estrelas = [];
for (let i = 0; i < 26; i++) estrelas.push({ b: star4(c.ator, 0, 0, 22 + R() * 32, i % 2 ? "#fff" : "#ffe45c"), x: R() * 1920, y: R() * 1000, f: 3 + R() * 5, d: R() * 6 });
const edita = lane([[159.3, 0], [159.6, 1, "power2.out"]]);
const CH = 1000;
const pcafe = P.caneca(c.ator);
const fone = P.fone(c.ator, { w: 130, h: 240 });
pill(fone.tela, 0, -30, 80, 12, 0, "#d8f6ff", 0.9);
const g = c.heroi();
const h = humor([[155.62, "normal"], [156.6, "surpreso"], [159.3, "chateado"], [161, "cansado"]]);
Mundos.moldura(c, "#14021e", "#1c0326", "#470724", { alto: false, folha: false });
return (T) => {
  const a = edita(T);
  estrelas.forEach((B) => B.b.setAttribute("transform", `translate(${B.x} ${B.y}) rotate(${(T * 70).toFixed(1)}) scale(${(a * (0.5 + 0.5 * Math.sin(T * B.f + B.d))).toFixed(3)})`));
  const S = 1.16;
  const xx = 960;
  g.pose({ T, x: xx, y: CH - 256 * S + 80, s: S, chao: CH + 80, ...h(T), look: [0.5, -0.2], mao: { e: [-120, 40], d: [120, 50] }, semGotas: true });
  const mE = g.maoE;
  const mD = g.maoD;
  pcafe.setAttribute("transform", `translate(${mE[0].toFixed(1)} ${(mE[1] - 40).toFixed(1)}) scale(-0.9 0.9)`);
  fone.setAttribute("transform", `translate(${mD[0].toFixed(1)} ${(mD[1] - 60).toFixed(1)}) rotate(6) scale(1.1)`);
};
