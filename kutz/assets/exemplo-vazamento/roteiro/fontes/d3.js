/* desculpa por existir: a mensagem sai, passa pelos outros e volta. Ele racha */
const W = c.mundo("escritorio", { janela: 40 });
c.camera({ cy: 640, x: [[97.83, 0], [107.2, 0], [108.2, 240, "power2.inOut"]], z: [[97.83, 1.0], [107.4, 1.03, "power1.inOut"], [108.4, 1.34, "power2.inOut"], [109.35, 1.38]] });
const CH = W.chao;
const S = 1.0;
const X = 560;
const palavras = [[99.67, "EXISTIR", 1040, 300], [100.79, "PERGUNTAR", 1320, 420], [102.31, "OPINIÃO", 1600, 300]];
palavras.forEach((q, i) => {
  c.pop(P.balao(c.ator, q[1], { size: 54, cor: "#fff4c2", lado: -1 }), q[2], q[3], { em: q[0], ate: 103.35, s: 1, bob: 4, r: i % 2 ? 2 : -2 });
  c.pop(P.palavra(c.ator, "DESCULPA", { size: 40, cor: "#ffd3f1", sombra: "#3a0458" }), q[2], q[3] - 74, { em: q[0] + 0.1, ate: 103.35, s: 1 });
});
const ps = [{ x: 1180, forma: "alto", liq: "verde" }, { x: 1440, forma: "largo", liq: "azul" }, { x: 1720, forma: "alto", liq: "roxo" }].map((o) => Object.assign(o, { g: c.outro({ forma: o.forma, liq: o.liq, nivel: 0.8 }), em: 103.35 }));
const env = P.envelope(c.ator);
const ex = lane([[103.91, X + 120], [105.43, 1440, "power2.inOut"], [105.91, 1560, "power2.out"], [107.19, X + 20, "power3.in"]]);
const ey = lane([[103.91, 480], [104.6, 260, "power2.out"], [105.43, 420, "power2.in"], [105.91, 300, "power2.out"], [107.19, 620, "power3.in"]]);
c.trilha(env, { x: ex, y: ey, r: (T) => (T < 105.91 ? -6 : (T - 105.91) * 560), s: 1, o: (T) => (T >= 103.91 && T < 107.25 ? 1 : 0) });
const g = c.heroi();
const h = humor([[97.83, "timido"], [99.6, "forcado"], [103.4, "falando"], [104.2, "timido"], [106.6, "medo"], [107.3, "triste"]]);
const m = gestos([[97.83, "peito"], [103.3, "pega"], [104.2, "peito"]]);
const hOut = humor([[103, "normal"], [105.3, "chateado"]]);
const q = lane([[107.2, 0], [107.27, 1], [107.6, 0, "power2.out"]]);
c.treme([107.25], [18]);
return (T) => {
  g.pose({ T, x: X, y: CH - 256 * S, s: S, sy: 1 - 0.16 * q(T), sx: 1 + 0.12 * q(T), chao: CH, ...h(T), mao: m(T), look: T < 103 ? [0.9, -0.1] : T < 105.9 ? [0.95, -0.3] : [0.95, 0.1] });
  ps.forEach((Q) => {
    const em = 103.35;
    const y = lane2(T, em, CH - 256 * 0.9);
    Q.g.pose({ T, x: Q.x, y, s: 0.9, chao: T > em + 0.3 ? CH : null, ...hOut(T), look: [-0.9, 0], mao: GESTO.repouso });
  });
};
function lane2(T, em, yf) {
  const a = Math.min(1, Math.max(0, (T - em) / 0.32));
  const e = 1 - Math.pow(1 - a, 3);
  return 1500 + (yf - 1500) * e;
}
