/* ele tropeça, a mão gentil levanta e ele tenta de novo */
const W = c.mundo("penumbra", { seed: 5 });
c.camera({ cy: 760, z: [[268.02, 1.0], [273.38, 1.05, "power1.inOut"]] });
const CH = W.chao;
const ob = P.montanha(c.ator);
ob.setAttribute("transform", `translate(1120 ${CH - 62}) scale(0.9)`);
const xH = lane([[268.02, 300], [269.14, 900, "none"], [269.7, 1040, "power2.out"], [271.0, 1040], [272.18, 760, "power2.inOut"], [272.82, 960, "power1.in"], [273.38, 1400, "power2.out"]]);
const ang = lane([[269.14, 0], [269.6, 86, "power2.in"], [270.42, 86], [270.98, 0, "back.out(1.6)"]]);
const pulo = lane([[272.82, 0], [273.1, 270, "power2.out"], [273.38, 200, "power1.in"]]);
const am = c.outro({ forma: "redondo", liq: "ouro", nivel: 0.42, simples: false });
const entra = lane([[269.8, 2100], [270.4, 1270, "power3.out"], [271.3, 1270], [271.8, 2100, "power2.in"]]);
const g = c.heroi();
const h = humor([[268.02, "sorriso"], [269.14, "surpreso"], [269.6, "triste"], [270.5, "chateado"], [271.2, "sorriso"], [272.2, "decidido"], [272.82, "feliz"]]);
return (T) => {
  const S = 0.96;
  const a = ang(T);
  const ph = T * 8;
  const anda = T < 269.14 || (T > 271.4 && T < 272.82);
  const qu = (a / 86) * 80;
  g.pose({ T, x: xH(T), y: CH - 256 * S + qu - pulo(T) - (anda ? Math.abs(Math.sin(ph)) * 7 : 0), s: S, rot: a, chao: a > 40 || pulo(T) > 2 ? null : CH, passo: anda ? ph : undefined, passada: anda ? 40 : 0, ...h(T), look: [0.9, 0], mao: a > 40 ? GESTO.ombros : GESTO.repouso, semGotas: true, sombra: a < 40 });
  am.pose({ T, x: entra(T), y: CH - 256 * 0.9, s: 0.9, chao: CH, lid: 0.1, brow: -8, boca: 0.9, rubor: 0.5, look: [-0.9, 0.2], mao: GESTO.pega, flip: -1 });
};
