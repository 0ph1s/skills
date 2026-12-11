/* um dia inteiro de desculpas riscado na parede; depois, a desculpa que faz sentido: o café derramado */
const W = c.mundo("escritorio", { janela: 1180 });
c.camera({ cy: 760, x: [[89.19, 0], [93.6, 0], [94.4, -260, "power2.inOut"]], z: [[89.19, 1.02], [97.83, 1.08, "power1.inOut"]] });
const CH = W.chao;
/* sol atravessa a janela: um dia inteiro em 4 segundos */
const sol = el("g", {}, c.W.mid);
el("circle", { r: 56, fill: "#ff9ad6" }, sol);
el("circle", { r: 36, fill: "#fff0f9" }, sol);
c.trilha(sol, { x: lane([[89.19, 1220], [93.2, 1860, "none"]]), y: lane([[89.19, 480], [91.2, 190, "power1.out"], [93.2, 480, "power1.in"]]) });
/* tracinhos: cada desculpa do dia */
const mar = el("g", {}, c.ator);
const R = rng(3);
const N = 40;
const tr = [];
for (let i = 0; i < N; i++) {
  const col = Math.floor(i / 5);
  const lin0 = Math.floor(col / 4);
  const px = 240 + (col % 4) * 150 + (i % 5) * 22;
  const py = 330 + lin0 * 110;
  const ln = i % 5 === 4 ? el("line", { x1: px - 104, y1: py + 40, x2: px - 10, y2: py - 40, stroke: "#fff0f9", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, mar) : el("line", { x1: px, y1: py - 40 + R() * 6, x2: px + R() * 6, y2: py + 40, stroke: "#fff0f9", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, mar);
  tr.push(ln);
}
const conta = lane([[89.6, 0], [92.7, N, "power1.in"]]);
const g = c.heroi();
const h = humor([[89.19, "normal"], [92.55, "surpreso"], [94, "normal"], [96.7, "medo"], [97.3, "timido"]]);
const m = gestos([[89.19, "repouso"], [92.6, "cabeca"], [93.8, "pega"], [96.7, "defesa"], [97.3, "peito"]]);
/* mesa e café: a câmera vai até eles em 94 s */
const mesa = P.mesa(c.ator, { w: 460, laptop: false });
mesa.setAttribute("transform", `translate(1260 ${CH - 130})`);
const cup = P.caneca(c.ator);
c.trilha(cup, { x: lane([[96.6, 1190], [97.0, 1270, "power2.in"]]), y: lane([[96.6, CH - 200], [97.0, CH - 186, "power2.in"]]), r: lane([[96.6, 0], [97.0, 96, "power2.in"]]), s: 0.92 });
const mancha = el("g", {}, c.ator);
el("path", { d: "M -90 0 C -70 -18, 90 -18, 110 2 C 130 26, 90 30, 60 22 C 50 62, 30 80, 26 22 C -10 30, -100 26, -90 0 Z", fill: "#5a2a1e" }, mancha);
el("ellipse", { cx: -30, cy: -2, rx: 28, ry: 5, fill: "#a64d38" }, mancha);
c.trilha(mancha, { x: 1360, y: CH - 142, s: lane([[97.0, 0], [97.3, 1, "back.out(2)"]]), o: (T) => (T > 97 ? 1 : 0) });
c.pop(P.balao(c.ator, "DESCULPA!", { size: 52, cor: "#fff4c2" }), 1140, 300, { em: 97.2, s: 1 });
const vs = P.visto(c.ator);
c.pop(vs, 1430, 280, { em: 97.45, s: 1.2 });
const xH = lane([[89.19, 1160], [93.6, 1160], [94.6, 980, "power2.inOut"]]);
return (T) => {
  const n = Math.floor(conta(T));
  tr.forEach((L, i) => L.setAttribute("opacity", i < n ? 0.95 : 0));
  const S = 0.96;
  g.pose({ T, x: xH(T), y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: T < 93.6 ? [-0.95, -0.25] : [0.95, 0.2], semGotas: true });
};
