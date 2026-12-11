/* 4: a voz tem corpo. Cada frase sai da boca dela e bate nele; ela cresce */
const W = c.mundo("penumbra", {});
c.camera({ cy: 700, z: [[236.09, 1.0], [246.1, 1.06, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 900, 640, 236.09, 0.7);
const mon = P.monstro(c.ator, c.fg, c.id + "-mo");
const fr = [[240.17, "VOCÊ É BURRO", 76], [241.77, "CLARO QUE ERROU", 66], [243.77, "QUEM VOCÊ PENSA QUE É?", 56]];
const Sm = lane([[236.09, 0.7], [240.6, 0.7], [240.9, 1.0, "back.out(2)"], [242.2, 1.0], [242.5, 1.3, "back.out(2)"], [244.2, 1.3], [244.5, 1.66, "back.out(2)"]]);
const g = c.heroi();
const fl = fr.map((q) => {
  const t = P.palavra(c.ator, q[1], { size: q[2], sombra: "#000220" });
  return { t, em: q[0] };
});
const h = humor([[236.09, "normal"], [237.85, "chateado"], [240.5, "medo"], [241, "triste"], [242.3, "medo"], [242.9, "triste"], [244.3, "medo"], [245, "triste"]]);
const m = gestos([[236.09, "peito"], [240.3, "defesa"], [241, "peito"], [242.1, "defesa"], [242.9, "cabeca"]]);
const X = 620;
const q = (T) => fr.reduce((v, f) => {
  const a = T - f[0] - 0.45;
  return a < 0 || a > 0.25 ? v : Math.max(v, Math.sin((a / 0.25) * Math.PI));
}, 0);
return (T) => {
  ab(T);
  const sm = Sm(T);
  const xm = 1480 - (sm - 1) * 40;
  const ym = CH - 150 * sm - 30 + 6 * Math.sin(T * 3);
  mon.setAttribute("transform", `translate(${xm.toFixed(1)} ${ym.toFixed(1)}) scale(${sm.toFixed(3)})`);
  const fal = fr.some((f) => T > f[0] && T < f[0] + 0.7);
  mon.set(T, [-1, 0.1], fal ? 0.85 : 0.3, 22);
  fl.forEach((F) => {
    const a = T - F.em;
    if (a < 0 || a > 1.3) { F.t.setAttribute("display", "none"); return; }
    F.t.setAttribute("display", "inline");
    const u = Math.min(1, a / 0.45);
    const e = u * u;
    const x = xm - 40 + (X + 60 - xm + 40) * e;
    const y = ym + 30 + (CH - 480 - ym - 30) * e;
    const queda = a > 0.45 ? (a - 0.45) * (a - 0.45) * 1200 : 0;
    F.t.setAttribute("transform", `translate(${x.toFixed(1)} ${(y + queda).toFixed(1)}) rotate(${(a > 0.45 ? (a - 0.45) * 60 : -4).toFixed(1)}) scale(${(0.5 + 0.7 * e).toFixed(2)})`);
    F.t.setAttribute("opacity", a > 0.9 ? (1 - (a - 0.9) / 0.4).toFixed(2) : 1);
  });
  const S = 0.98;
  const k = q(T);
  g.pose({ T, x: X - k * 26, y: CH - 256 * S, s: S, rot: -k * 8, sx: 1 - 0.1 * k, chao: CH, ...h(T), mao: m(T), look: [0.95, -0.1], semGotas: true });
};
