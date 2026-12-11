/* ao amigo, nunca. No espelho, todo dia. Racha enquanto chama isso de realista */
const W = c.mundo("penumbra", { seed: 2 });
c.camera({ cy: 700, x: [[246.1, 0], [248.7, 0], [249.3, -40, "power2.inOut"]], z: [[246.1, 1.0], [254.9, 1.08, "power1.inOut"]] });
const CH = W.chao;
/* primeira metade: o amigo */
const am = c.outro({ forma: "largo", liq: "rosa", nivel: 0.8, simples: false });
const hA = humor([[246.1, "sorriso"]]);
const cor = P.coracao(c.ator, "#ff4fb0");
c.trilha(cor, { x: 960, y: (T) => 450 + 8 * Math.sin(T * 3), s: lane([[246.42, 0], [246.75, 2, "back.out(3)"], [248.4, 2], [248.85, 0, "power2.in"]]), o: (T) => (T < 248.85 ? 1 : 0) });
/* segunda metade: o espelho */
const esp = P.espelho(c.ator);
c.trilha(esp, { x: 1260, y: lane([[248.8, 1500], [249.3, CH - 300, "back.out(1.4)"]]), s: 1.1, o: (T) => (T > 248.8 ? 1 : 0) });
const cp = el("clipPath", { id: c.id + "-esp" }, Art.defsOf(c.fg));
const cpE = el("ellipse", { cx: 1260, cy: CH - 300, rx: 165, ry: 258 }, cp);
const refl = el("g", { "clip-path": `url(#${c.id}-esp)` }, c.ator);
const v2 = c.outro({ pai: refl, forma: "redondo", liq: "ouro", nivel: 0.5, simples: false });
const hR = humor([[248.98, "bravo"], [253.9, "orgulho"]]);
const dizendo = P.balao(c.ator, "VOCÊ É BURRO", { size: 46, cor: "#ff5a8f", tinta: "#fff", sombra: "#000220", lado: -1 });
c.pop(dizendo, 1100, 300, { em: 250.42, s: 1 });
const g = c.heroi();
const h = humor([[246.1, "sorriso"], [249.1, "normal"], [250.42, "chateado"], [251.7, "triste"], [252.0, "medo"], [252.5, "triste"], [253.9, "forcado"]]);
const m = gestos([[246.1, "aberto"], [248.7, "repouso"], [250.4, "peito"], [253.9, "ombros"]]);
const xH = lane([[246.1, 660], [248.7, 660], [249.6, 760, "power2.inOut"]]);
const q = lane([[252, 0], [252.08, 1], [252.5, 0, "power2.out"]]);
return (T) => {
  const S = 1.04;
  const volta = T > 248.7;
  g.pose({ T, x: xH(T), y: CH - 256 * S, s: S, sy: 1 - 0.14 * q(T), sx: 1 + 0.1 * q(T), chao: CH, ...h(T), mao: m(T), look: [0.95, -0.05] });
  am.pose({ T, x: 1260 + (volta ? (T - 248.7) * 1400 : 0), y: CH - 256 * 0.98, s: 0.98, chao: CH, ...hA(T), look: [-0.9, 0], mao: GESTO.peito, flip: -1 });
  refl.setAttribute("display", T > 249.1 ? "inline" : "none");
  v2.pose({ T, x: 1260, y: CH - 280, s: 0.58, flip: -1, chao: CH - 110, ...hR(T), look: [0.95, -0.05], mao: GESTO.peito });
};
