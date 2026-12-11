/* solução: a luz entra, e cada desculpa vira um obrigado na frente da mesma pessoa */
const W = c.mundo("escritorio", { janela: 1180 });
c.camera({ cy: 700, z: [[109.35, 1.0], [121.99, 1.06, "power1.inOut"]] });
const CH = W.chao;
const luz = luzSolucao(c, 760, -120, 109.51, { forca: 0.75 });
const col = c.outro({ forma: "alto", liq: "verde", nivel: 0.8, simples: false });
const g = c.heroi();
const h = humor([[109.35, "triste"], [109.8, "surpreso"], [110.6, "normal"], [113.35, "timido"], [115.59, "sorriso"], [117.27, "timido"], [119.75, "feliz"]]);
const m = gestos([[109.35, "peito"], [110.4, "repouso"], [113.35, "peito"], [115.59, "aberto"], [117.27, "peito"], [119.75, "aberto"]]);
const hC = humor([[109.35, "chateado"], [115.8, "sorriso"], [117.27, "normal"], [120, "feliz"]]);
const mC = gestos([[109.35, "quadril"], [116, "repouso"]]);
/* relógio na parede do colega: o atraso */
const rel = P.relogio(c.ator);
c.pop(rel, 1500, 400, { em: 113.5, ate: 117.15, s: 0.72, bob: 3 });
c.trilha(el("g", {}, c.ator), {});
const fone = P.fone(c.ator, { w: 190, h: 340 });
c.pop(fone, 1500, 420, { em: 117.4, s: 0.95, bob: 3 });
for (let i = 0; i < 6; i++) pill(fone.tela, 0, -90 + i * 34, 130, 14, 0, "#d8f6ff", 0.9);
/* corações pequenos quando vira obrigado */
[[115.75, 1160, 380], [115.95, 1270, 300], [119.95, 1150, 380], [120.15, 1280, 300]].forEach((q) => c.pop(P.coracao(c.ator, "#ff5ab0"), q[1], q[2], { em: q[0], ate: q[0] + 1.1, s: 1, bob: 6 }));
return (T) => {
  luz(T);
  const S = 1.0;
  g.pose({ T, x: 640, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, T < 110.5 ? -0.8 : -0.05] });
  col.pose({ T, x: 1200, y: CH - 256 * 1.04 - 30, s: 1.04, chao: CH, ...hC(T), mao: mC(T), look: [-0.9, 0] });
};
