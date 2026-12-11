/* solução: a frase cruel é riscada a lápis, e a voz começa a encolher */
const W = c.mundo("penumbra", { seed: 6 });
c.camera({ cy: 700, z: [[273.38, 1.0], [284.82, 1.06, "power1.inOut"]] });
const CH = W.chao;
const luz = luzSolucao(c, 760, -140, 273.62, { forca: 0.55 });
const mon = P.monstro(c.ator, c.fg, c.id + "-mo");
const Sm = lane([[273.38, 1.5], [279.78, 1.5], [281.0, 1.0, "back.out(1.6)"], [284.82, 0.84, "power1.inOut"]]);
/* a folha, com a frase */
const fol = el("g", {}, c.ator);
const pap = P.papel(fol, { w: 560, h: 300 });
const fr = P.palavra(fol, "VOCÊ É BURRO", { size: 56, cor: "#c2185b", sombra: "#f4e6c0", prof: 0 });
fr.setAttribute("transform", "translate(0 -30)");
const risco = el("path", { d: "M -210 -30 L 210 -30", stroke: "#0d0a52", "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "0 1.1" }, fol);
const nova = P.palavra(fol, "EU ERREI", { size: 72, cor: "#0d0a52", sombra: "#ffb01f", prof: 3 });
c.trilha(nova, { x: 0, y: 60, s: lane([[282.9, 0], [283.3, 1, "back.out(2.4)"]]), o: (T) => (T > 282.9 ? 1 : 0) });
c.trilha(fol, { x: 1180, y: lane([[276.2, 1500], [276.8, 560, "back.out(1.3)"]]), r: -3, o: (T) => (T > 276.2 ? 1 : 0) });
const lp = P.lapis(c.ator);
const lx = lane([[279.78, 970], [280.3, 1390, "power1.inOut"], [282.8, 1390], [283.4, 1000, "power2.out"]]);
const ly = lane([[279.78, 490], [280.3, 490], [282.8, 490], [283.4, 620, "power2.out"]]);
c.trilha(lp, { x: lx, y: ly, r: 28, s: 1, o: (T) => (T > 279.6 ? 1 : 0) });
const amigo = c.outro({ forma: "largo", liq: "rosa", nivel: 0.8 });
const emA = lane([[277.54, 0], [277.9, 1, "back.out(2)"], [279.5, 1], [279.8, 0, "power2.in"]]);
const g = c.heroi();
const h = humor([[273.38, "triste"], [274.42, "normal"], [276.26, "decidido"], [277.54, "falando"], [279.2, "normal"], [279.78, "decidido"], [283, "sorriso"]]);
const m = gestos([[273.38, "peito"], [275, "repouso"], [279.78, "pega"]]);
const dash = lane([[280.0, 0], [281.6, 1, "power1.inOut"]]);
return (T) => {
  luz(T);
  risco.setAttribute("stroke-dasharray", `${dash(T).toFixed(3)} 1.2`);
  const sm = Sm(T);
  mon.setAttribute("transform", `translate(1660 ${(CH - 150 * sm - 30 + 6 * Math.sin(T * 3)).toFixed(1)}) scale(${sm.toFixed(3)})`);
  mon.set(T, [-1, 0.1], T < 279.78 ? 0.6 : 0.1, T < 279.78 ? 22 : -8);
  const S = 1.06;
  g.pose({ T, x: 500, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: [0.95, -0.1] });
  const a = emA(T);
  amigo.root.setAttribute("display", a > 0.01 ? "inline" : "none");
  amigo.pose({ T, x: 880, y: CH - 256 * 0.74 + (1 - a) * 500, s: 0.74, chao: CH, boca: 0.9, feliz: 1, rubor: 0.8, mao: GESTO.peito, look: [0, 0] });
};
