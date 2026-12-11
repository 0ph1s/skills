/* Bandura, décadas de pilhas de papel. Autoeficácia: acreditar que consegue */
const W = c.mundo("quarto", { janela: -1000 });
c.camera({ cy: 700, z: [[310.41, 1.0], [319.53, 1.06, "power1.inOut"]] });
const CH = W.chao;
const prof = c.outro({ forma: "alto", liq: "azul", nivel: 0.7, simples: false });
const oc = el("g", { fill: "none", stroke: "#0d0a52", "stroke-width": 7 }, prof.slot);
el("circle", { cx: -34, cy: -78, r: 37 }, oc);
el("circle", { cx: 40, cy: -82, r: 32 }, oc);
const bi = el("path", { d: "M -46 -18 Q 4 6 54 -22 Q 4 -8 -46 -18 Z", fill: "#ecfcff" }, prof.slot);
const hP = humor([[310.41, "normal"], [311.21, "falando"], [312.6, "normal"]]);
/* pilhas de papel: décadas */
const R = rng(5);
for (let k = 0; k < 5; k++) {
  const cols = [260, 430, 600, 1660, 1490][k];
  const h = 5 + k * 3;
  for (let i = 0; i < h; i++) {
    const pp = el("g", {}, c.ator);
    const a = P.papel(pp, { w: 150, h: 60 });
    const em = 312.73 + k * 0.1 + i * 0.05;
    c.pop(pp, cols + (R() - 0.5) * 12, CH - 10 - i * 32, { em, d: 0.14, s: 1, r: (R() - 0.5) * 7 });
  }
}
const g = c.heroi();
const entra = lane([[315.93, -500], [316.6, 960, "power3.out"]]);
const h0 = humor([[315.93, "decidido"], [317.61, "orgulho"], [318.97, "feliz"]]);
const m0 = gestos([[315.93, "repouso"], [317.6, "cima"]]);
const xP = lane([[310.41, 960], [315.6, 960], [316.2, 1180, "power2.inOut"]]);
return (T) => {
  const S = 0.95;
  const xh = entra(T);
  const on = T > 315.9;
  g.root.setAttribute("display", on ? "inline" : "none");
  g.pose({ T, x: xh, y: CH - 256 * S - (T > 318.97 ? Math.abs(Math.sin(T * 6)) * 30 : 0), s: S, chao: T > 318.97 ? null : CH, ...h0(T), mao: m0(T), look: [0.2, -0.3], semGotas: true, semLuz: !on });
  prof.pose({ T, x: xP(T), y: CH - 256 * 1.1, s: 1.1, chao: CH, ...hP(T), mao: GESTO.quadril, look: [T < 316 ? 0.2 : -0.9, 0] });
};
