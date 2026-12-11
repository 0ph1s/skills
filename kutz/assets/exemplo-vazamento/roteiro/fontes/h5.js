/* promessas tão pequenas que é impossível falhar: três degraus baixinhos e um visto de ouro em cada */
const W = c.mundo("quarto", { janela: 1160 });
c.camera({ cy: 720, z: [[328.73, 1.03], [341.37, 1.0, "power1.inOut"]] });
const CH = W.chao;
const luz = luzSolucao(c, 960, -140, 328.89, { forca: 0.55 });
/* degraus */
const deg = [[720, 333.53, "2 MINUTOS", P.livro(c.ator, { capa: "#c2150f" })], [1120, 335.37, "1 PÁGINA", P.papel(c.ator, { w: 150, h: 190 })], [1520, 337.97, "5 MINUTOS", null]];
deg.forEach((q, i) => {
  const b = el("g", {}, c.ator);
  el("rect", { x: -160, y: -18, width: 320, height: 56, rx: 16, fill: "#fae969", transform: "translate(0,-5)" }, b);
  el("rect", { x: -160, y: -18, width: 320, height: 56, rx: 16, fill: "#8a510c" }, b);
  c.pop(b, q[0], CH + 8 - i * 40, { em: q[1] - 0.2, s: 1 });
  const rot = P.palavra(c.ator, q[2], { size: 66, sombra: "#631c07", prof: 7 });
  c.pop(rot, q[0], 340 - i * 10, { em: q[1], s: 1, bob: 3 });
  if (q[3]) c.pop(q[3], q[0], 480 - i * 20, { em: q[1] + 0.05, s: 0.7, bob: 4 });
  c.pop(P.visto(c.ator), q[0] + 120, 450 - i * 20, { em: q[1] + 1.2, s: 1 });
});
const tenis = el("g", {}, c.ator);
el("path", { d: "M -70 10 C -66 -32, -30 -36, -6 -26 C 18 -6, 60 -2, 80 14 C 90 30, 70 34, 50 34 L -60 34 C -72 34, -72 20, -70 10 Z", fill: "#ff3f6e" }, tenis);
el("rect", { x: -74, y: 24, width: 160, height: 14, rx: 7, fill: "#fff7e0" }, tenis);
c.pop(tenis, 1520, 470, { em: 338.0, s: 1.2, bob: 4 });
const carim = P.visto(c.ator);
c.pop(carim, 960, 620, { em: 340.49, s: 3, d: 0.22 });
const xH = lane([[328.73, 320], [333.3, 320], [334.0, 720, "power2.inOut"], [335.1, 720], [335.8, 1120, "power2.inOut"], [337.7, 1120], [338.4, 1520, "power2.inOut"], [340.2, 1520], [341.0, 1500]]);
const yb = lane([[328.73, 0], [333.3, 0], [334.0, 30, "power2.out"], [335.1, 30], [335.8, 70, "power2.out"], [337.7, 70], [338.4, 110, "power2.out"]]);
const pula = (T) => [[333.3, 334], [335.1, 335.8], [337.7, 338.4]].reduce((v, q) => (T > q[0] && T < q[1] ? Math.sin(((T - q[0]) / (q[1] - q[0])) * Math.PI) * 90 : v), 0);
const g = c.heroi();
const h = humor([[328.73, "normal"], [331.05, "surpreso"], [332.73, "sorriso"], [334, "feliz"], [335, "sorriso"], [335.9, "feliz"], [337, "sorriso"], [338.5, "feliz"], [340, "orgulho"]]);
const m = gestos([[328.73, "repouso"], [333.3, "aberto"], [334, "repouso"], [335.1, "aberto"], [335.8, "repouso"], [337.7, "aberto"], [338.4, "cima"], [339.6, "quadril"]]);
return (T) => {
  luz(T);
  const S = 0.72;
  const p = pula(T);
  const ch = CH - yb(T) + 16;
  g.pose({ T, x: xH(T), y: ch - 256 * S - p, s: S, chao: p > 2 ? null : ch, ...h(T), mao: m(T), look: [0.9, -0.1], semGotas: true, sombra: p < 2 });
};
