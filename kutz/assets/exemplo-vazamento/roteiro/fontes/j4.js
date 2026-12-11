/* emprestado: cada um puxa o seu cartão de volta. A torre cai, sétima rachadura */
const W = c.mundo("profundo", { holo: 1190 });
c.camera({ cy: 640, z: [[427.61, 1.0], [433.29, 1.1, "power1.inOut"]] });
c.treme([431.2], [34]);
const CH = W.chao;
const cores = ["#2f9dff", "#ff4fb0", "#3fd46b", "#8a4dff"];
const X = 1190;
const blocos = [];
const R = rng(6);
for (let i = 0; i < 6; i++) {
  const b = el("g", {}, c.ator);
  el("rect", { x: -170, y: -32, width: 340, height: 64, rx: 12, fill: cores[i % 4] }, b);
  el("rect", { x: -170, y: 4, width: 340, height: 28, rx: 10, fill: "#0d0a52", opacity: 0.3 }, b);
  const co = P.coracao(b, "#fff");
  co.setAttribute("transform", "translate(-110 -2) scale(0.5)");
  pill(b, 40, -2, 160, 12, 0, "#fff", 0.8);
  /* puxados um a um, a partir de 430,97 */
  const sai = 430.97 + (5 - i) * 0.04 + R() * 0.05;
  const lado = i % 2 ? 1 : -1;
  blocos.push({ b, i, sai, lado, r: (R() - 0.5) * 80 });
}
const liqs = ["azul", "rosa", "verde", "roxo"];
const out = [[130, "azul"], [330, "rosa"], [1640, "verde"], [1820, "roxo"]].map((q, i) => ({ v: c.outro({ forma: i % 2 ? "alto" : "largo", liq: q[1], nivel: 0.86 }), x: q[0] }));
const hO = humor([[427.61, "sorriso"], [430.41, "normal"], [430.97, "orgulho"]]);
const g = c.heroi();
const h = humor([[427.61, "normal"], [428.89, "sorriso"], [430.97, "medo"], [431.3, "grito"], [431.6, "triste"]]);
const S = 0.7;
const alt0 = 6 * 62;
const ccai = lane([[431.0, 0], [431.2, 1, "power2.in"]]);
const qq = lane([[431.2, 0], [431.28, 1], [431.7, 0, "power2.out"]]);
return (T) => {
  blocos.forEach((B) => {
    const yf = CH - 28 - B.i * 62;
    const a = T - B.sai;
    if (a < 0) { B.b.setAttribute("transform", `translate(${X + (B.i % 2 ? 6 : -6)} ${yf})`); return; }
    B.b.setAttribute("transform", `translate(${(X + B.lado * a * 2400).toFixed(1)} ${(yf - a * 80 + a * a * 700).toFixed(1)}) rotate(${(B.r * a * 3).toFixed(1)})`);
  });
  const cf = CH - alt0 * (1 - ccai(T));
  g.pose({ T, x: X, y: cf - 256 * S, s: S, sy: 1 - 0.3 * qq(T), sx: 1 + 0.22 * qq(T), chao: cf, ...h(T), look: T < 430.9 ? [0, -0.1] : [0, 0.8], mao: T > 431 ? GESTO.cima : GESTO.repouso, semGotas: T < 431.4 });
  out.forEach((Q) => {
    const fl = Q.x < 960 ? 1 : -1;
    Q.v.pose({ T, x: Q.x, y: CH - 256 * 0.8, s: 0.8, chao: CH, ...hO(T), look: [0.9, -0.2], flip: fl, mao: T > 430.9 ? GESTO.pega : GESTO.repouso });
  });
};
