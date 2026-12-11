/* solução: ele escreve a própria opinião primeiro. Só depois os bilhetes dos outros, na bandeja, sem carimbo */
const W = c.mundo("profundo", { holo: 500 });
c.camera({ cy: 680, z: [[433.29, 1.0], [448.4, 1.07, "power1.inOut"]] });
const CH = W.chao;
const luz = luzSolucao(c, 480, -140, 433.53, { forca: 0.55 });
const fol = el("g", {}, c.ator);
P.papel(fol, { w: 420, h: 300 });
const riscos = [[-30, 300], [20, 260], [70, 220]].map((q) => el("path", { d: `M -150 ${q[0]} L ${-150 + q[1]} ${q[0]}`, stroke: "#3a2fa8", "stroke-width": 9, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "0 1.1" }, fol));
const tit = P.palavra(fol, "O QUE EU ACHO", { size: 40, cor: "#0d0a52", prof: 0 });
tit.setAttribute("transform", "translate(0 -94)");
c.trilha(fol, { x: 960, y: lane([[437.2, 1400], [437.7, 560, "back.out(1.4)"]]), r: -2, s: 1.1, o: (T) => (T > 437.2 ? 1 : 0) });
const lapis = P.lapis(c.ator);
const eLap = lane([[438.49, 0], [439.7, 1, "none"]]);
c.trilha(lapis, { x: (T) => 830 + 260 * eLap(T) + 8 * Math.sin(T * 30), y: (T) => 500 + 90 * eLap(T), r: 26, s: 0.9, o: (T) => (T > 438.3 && T < 441.9 ? 1 : 0) });
const dash = [lane([[438.49, 0], [438.95, 1]]), lane([[438.95, 0], [439.35, 1]]), lane([[439.35, 0], [439.75, 1]])];
c.pop(P.balao(c.ator, "FICOU BOM?", { size: 44, cor: "#fff4c2", lado: -1 }), 1300, 300, { em: 439.85, ate: 442.2, s: 1 });
c.pop(P.balao(c.ator, "O QUE MUDARIA?", { size: 44, cor: "#fff4c2", lado: -1 }), 1420, 420, { em: 440.81, ate: 442.2, s: 1 });
/* os outros chegam com bilhetes: vão para a bandeja, não viram veredito */
const ban = el("g", {}, c.ator);
el("path", { d: "M -170 -24 L 170 -24 L 136 30 L -136 30 Z", fill: "#31a0cc" }, ban);
el("rect", { x: -180, y: -36, width: 360, height: 18, rx: 9, fill: "#7df0ff" }, ban);
c.pop(ban, 1510, CH - 40, { em: 442.4, s: 1.1 });
[[443.45, 1290, "rosa", "alto"], [444.25, 1730, "verde", "largo"]].forEach((q, i) => {
  const bil = P.papel(c.ator, { w: 120, h: 90 });
  c.voa(bil, [q[1], 520], [1510 + (i ? 30 : -30), CH - 66], { em: q[0] + 0.3, ate: q[0] + 0.9, ease: "power2.inOut", arco: 110, r: [i ? 10 : -10, i ? 4 : -4] });
});
const outs = [{ x: 1290, v: c.outro({ forma: "alto", liq: "rosa", nivel: 0.8 }), em: 442.9 }, { x: 1740, v: c.outro({ forma: "largo", liq: "verde", nivel: 0.8 }), em: 443.7 }];
const hO = humor([[442.9, "sorriso"]]);
/* carimbo riscado */
const cr = P.carimbo(c.ator);
c.pop(cr, 1540, 300, { em: 445.9, s: 0.9 });
c.pop(P.xis(c.ator), 1540, 290, { em: 446.3, s: 1.9 });
const fa = el("g", {}, c.ator);
star4(fa, 0, 0, 90, "#ff8a12");
star4(fa, 0, 0, 58, "#fffbe0");
const S = 1.12;
const X = 430;
const y0 = CH - 256 * S;
const fx0 = X - 70 * S;
const fy0 = y0 + 118 * S;
c.trilha(fa, { x: fx0, y: fy0, r: (T) => T * 160, s: lane([[442.33, 0], [442.63, 1.1, "back.out(3)"], [443.2, 0, "power2.in"]]), o: (T) => (T >= 442.33 && T < 443.2 ? 1 : 0) });
const g = c.heroi();
const h = humor([[433.29, "triste"], [434.49, "normal"], [435.6, "decidido"], [439.85, "normal"], [441.5, "sorriso"], [442.33, "orgulho"], [445.5, "sorriso"], [446.5, "feliz"]]);
const m = gestos([[433.29, "peito"], [434.5, "repouso"], [437.8, "pega"], [442.2, "quadril"]]);
const cob = cobre(c, 720, 1000, 447.85, 448.4);
return (T) => {
  luz(T);
  dash.forEach((f, i) => riscos[i].setAttribute("stroke-dasharray", `${f(T).toFixed(3)} 1.2`));
  g.pose({ T, x: X, y: y0, s: S, chao: CH, ...h(T), mao: m(T), look: [0.95, -0.05], semGotas: true });
  outs.forEach((Q) => {
    const a = Math.min(1, Math.max(0, (T - Q.em) / 0.5));
    const e = 1 - (1 - a) * (1 - a);
    Q.v.root.setAttribute("display", a > 0 ? "inline" : "none");
    Q.v.pose({ T, x: Q.x + (1 - e) * (Q.x < 1400 ? 1100 : 700), y: CH - 256 * 0.86, s: 0.86, chao: CH, ...hO(T), look: [-0.7, 0.2], mao: GESTO.pega, flip: Q.x < 1400 ? 1 : -1 });
  });
  cob(T);
};
