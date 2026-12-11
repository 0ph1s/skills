/* 6: na selva, as três coisas pequenas parecem feras. Ele se esconde atrás da folhagem */
const W = c.mundo("sombria", {});
c.camera({ cy: 760, z: [[349.32, 1.0], [359.48, 1.07, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 900, 640, 349.32, 0.7);
const tel = P.telefoneMonstro(c.ator, c.fg, c.id + "-tm");
const toca = (T) => (T > 353.16 ? 6 * Math.sin(T * 62) : 0);
c.trilha(tel, { x: (T) => 1000 + toca(T), y: lane([[353.16, 1400], [353.6, 560, "back.out(1.5)"]]), r: (T) => (T > 353.16 ? 4 * Math.sin(T * 47) : 0), s: 1.05, o: (T) => (T > 353.1 ? 1 : 0) });
const po = P.porta(c.ator, { batente: "#4fd8c8", cor: "#0a2a4a", esc: "#04354d" });
c.trilha(po, { x: 1340, y: lane([[355.16, 1500], [355.6, CH + 10, "back.out(1.4)"]]), s: 1.3, o: (T) => (T > 355.1 ? 1 : 0) });
const fr = el("g", {}, c.ator);
[[-32, 0], [32, 0]].forEach((q) => {
  el("circle", { cx: q[0], cy: q[1], r: 18, fill: "#ff3f6e" }, fr);
  el("circle", { cx: q[0], cy: q[1], r: 8, fill: "#fff" }, fr);
});
c.pop(fr, 1340, CH - 240, { em: 355.96, s: 1 });
const b = P.balao(c.ator, "?", { size: 120, w: 200, h: 190, cor: "#fff4c2" });
c.pop(b, 1660, 480, { em: 357.08, s: 1.05, r: 5, bob: 6 });
/* folhagem na frente dele: ele some atrás dela */
const g = c.heroi();
const fol = el("g", {}, c.ator);
bush(fol, 260, 700, CH + 40, 100, "#04354d", 31, 300);
bush(fol, 280, 680, CH + 60, 76, "#296f5c", 33, 300);
const h = humor([[349.32, "normal"], [350.6, "chateado"], [353.3, "medo"], [355.4, "medo"], [357.2, "grito"], [358.2, "medo"]]);
const baixa = lane([[349.32, 0], [353.2, 0], [353.7, 70, "power2.out"], [355.3, 70], [355.8, 150, "power2.out"], [357.1, 150], [357.6, 230, "power2.out"]]);
return (T) => {
  ab(T);
  const S = 1.0;
  g.pose({ T, x: 480, y: CH - 256 * S + baixa(T), s: S, ...h(T), look: [0.95, -0.1], mao: GESTO.peito, semGotas: true, sombra: false, chao: CH + 200 });
};
