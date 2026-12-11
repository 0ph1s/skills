/* Crocker: quando o valor vem de fora, ele fica de pé sobre uma torre de cartões dos outros */
const W = c.mundo("profundo", { holo: 620 });
c.camera({ cy: 640, z: [[416.97, 1.0], [427.61, 1.05, "power1.inOut"]] });
const CH = W.chao;
const prof = c.outro({ forma: "largo", liq: "rosa", nivel: 0.72, simples: false });
const oc = el("g", { fill: "none", stroke: "#0d0a52", "stroke-width": 7 }, prof.slot);
el("circle", { cx: -60, cy: -30, r: 44 }, oc);
el("circle", { cx: 64, cy: -32, r: 38 }, oc);
const hP = humor([[416.97, "normal"], [417.85, "falando"], [419, "normal"], [424.5, "sorriso"]]);
/* torre: cada cartão cai em cima do outro, com um joinha de quem deu */
const torre = el("g", {}, c.ator);
const cores = ["#2f9dff", "#ff4fb0", "#3fd46b", "#8a4dff"];
const blocos = [];
for (let i = 0; i < 6; i++) {
  const b = el("g", {}, torre);
  el("rect", { x: -170, y: -32, width: 340, height: 64, rx: 12, fill: cores[i % 4] }, b);
  el("rect", { x: -170, y: 4, width: 340, height: 28, rx: 10, fill: "#0d0a52", opacity: 0.3 }, b);
  const co = P.coracao(b, "#fff");
  co.setAttribute("transform", "translate(-110 -2) scale(0.5)");
  pill(b, 40, -2, 160, 12, 0, "#fff", 0.8);
  blocos.push({ b, em: 420.81 + i * 0.42, i });
}
const g = c.heroi();
const h = humor([[416.97, "normal"], [422.25, "sorriso"], [423.93, "normal"], [426.33, "medo"]]);
const X = 620;
const bambo = lane([[423.9, 0], [426.33, 1, "power1.in"]]);
return (T) => {
  const ba = bambo(T);
  const S = 0.66;
  let n = 0;
  blocos.forEach((B) => {
    if (T < B.em) { B.b.setAttribute("display", "none"); return; }
    B.b.setAttribute("display", "inline");
    n = B.i + 1;
    const dt = T - B.em;
    const yf = CH - 28 - B.i * 62;
    const yy = dt < 0.24 ? yf - 500 * (1 - (dt / 0.24) * (dt / 0.24)) : yf;
    const des = ba * 26 * Math.sin(T * 8.2) * ((B.i + 1) / 6) * ((B.i + 1) / 6) + (B.i % 2 ? 6 : -6);
    B.b.setAttribute("transform", `translate(${(X + des).toFixed(1)} ${yy.toFixed(1)}) rotate(${(ba * 3 * Math.sin(T * 8.2 + B.i)).toFixed(2)})`);
  });
  /* sobe junto com a torre */
  const alt = lane2(T, blocos);
  const des = ba * 26 * Math.sin(T * 8.2);
  const cf = CH - alt;
  g.pose({ T, x: X + des, y: cf - 256 * S, s: S, chao: cf, rot: ba * 6 * Math.sin(T * 8.2), ...h(T), look: [T < 426 ? 0.8 : 0, T < 426 ? 0 : 0.7], mao: T > 424 ? GESTO.aberto : GESTO.repouso, semGotas: true });
  prof.pose({ T, x: 1420, y: CH - 256 * 1.14, s: 1.14, chao: CH, ...hP(T), look: [-0.9, -0.2], mao: T < 422 ? GESTO.repouso : GESTO.aponta, flip: -1 });
};
function lane2(T, bl) {
  let a = 0;
  bl.forEach((B) => {
    const u = Math.min(1, Math.max(0, (T - B.em - 0.2) / 0.1));
    a += 62 * u;
  });
  return a;
}
