/* a boca sorri enquanto o corpo inteiro treme. Depois ele sai carregando a caixa, menor e rachado */
const W = c.mundo("sala", { janela: 1320 });
c.camera({ cx: 620, cy: 480, z: [[194.89, 1.5], [197.7, 1.72, "power1.in"], [198.3, 1.0, "power3.inOut"]] });
const CH = W.chao;
const treme = lane([[194.89, 0.2], [197.4, 1, "power1.in"], [197.9, 0, "power2.out"]]);
const xH = lane([[197.9, 620], [200.73, 1300, "none"]]);
const Sz = lane([[194.89, 1.05], [199.0, 1.05], [199.5, 0.86, "back.out(2)"]]);
const g = c.heroi();
const h = humor([[194.89, "forcado"], [197.93, "chateado"], [199.0, "medo"], [199.5, "triste"]]);
const cx = P.caixa(c.ator, "", { w: 190, h: 130 });
const o = lane([[197.8, 0], [197.95, 1]]);
const q = lane([[199, 0], [199.08, 1], [199.5, 0, "power2.out"]]);
return (T) => {
  const t = treme(T);
  const S = Sz(T);
  const x = xH(T) + t * 9 * Math.sin(T * 70);
  const anda = T > 197.9;
  const ph = T * 7;
  const y = CH - 256 * S - (anda ? Math.abs(Math.sin(ph)) * 7 : 0) + t * 6 * Math.cos(T * 61);
  g.pose({ T, x, y, s: S, sy: 1 - 0.12 * q(T), sx: 1 + 0.1 * q(T), rot: t * 2 * Math.sin(T * 53), balanco: t * 7 * Math.sin(T * 40), chao: CH, passo: anda ? ph : undefined, passada: anda ? 34 : 0, ...h(T), look: T < 197.9 ? [0, 0.1] : [0.8, 0.3], mao: anda ? { e: [40, 60], d: [190, 60] } : GESTO.repouso, semGotas: true });
  cx.setAttribute("display", o(T) > 0 ? "inline" : "none");
  cx.setAttribute("transform", `translate(${(x + 130 * S).toFixed(1)} ${(y + 20).toFixed(1)}) rotate(${(3 * Math.sin(ph)).toFixed(1)}) scale(${S.toFixed(2)})`);
};
