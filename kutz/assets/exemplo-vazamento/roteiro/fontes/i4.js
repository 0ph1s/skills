/* solução: três passos pequenos para a frente, e a fera desincha a cada um */
const W = c.mundo("sombria", { seed: 6 });
c.camera({ cy: 800, z: [[382.36, 1.04], [392.92, 1.0, "power1.inOut"]] });
const CH = W.chao;
const luz = luzSolucao(c, 760, -160, 382.6, { forca: 0.5 });
const mon = P.monstro(c.ator, c.fg, c.id + "-mo", { c1: "#00121e", c2: "#04354d", rim: "#7df0d0", anel: "#ff3f6e" });
const passos = [388.44, 389.72, 390.92];
const Sm = lane([[382.36, 2.3], [passos[0], 2.3], [passos[0] + 0.4, 1.72, "back.out(2)"], [passos[1], 1.72], [passos[1] + 0.4, 1.22, "back.out(2)"], [passos[2], 1.22], [passos[2] + 0.4, 0.78, "back.out(2)"]]);
const xH = lane([[382.36, 360], [passos[0], 360], [passos[0] + 0.5, 600, "power2.out"], [passos[1], 600], [passos[1] + 0.5, 800, "power2.out"], [passos[2], 800], [passos[2] + 0.5, 980, "power2.out"]]);
const Sh = lane([[382.36, 0.8], [passos[0], 0.8], [passos[0] + 0.4, 0.88, "back.out(2)"], [passos[1], 0.88], [passos[1] + 0.4, 0.96, "back.out(2)"], [passos[2], 0.96], [passos[2] + 0.4, 1.06, "back.out(2)"]]);
const g = c.heroi();
const h = humor([[382.36, "medo"], [383.48, "normal"], [386.68, "decidido"], [388.44, "falando"], [389.1, "decidido"], [389.72, "falando"], [390.4, "decidido"], [390.92, "falando"], [391.6, "sorriso"]]);
const m = gestos([[382.36, "peito"], [383.5, "repouso"], [388.44, "acena"], [389.3, "repouso"], [389.72, "pega"], [390.4, "repouso"], [391, "aponta"], [391.8, "quadril"]]);
[[388.44, "OI", 620, 340, 80, 389.6], [389.72, "UMA PERGUNTA", 820, 300, 54, 390.8], [390.92, "ENVIAR", 1000, 300, 62, 392.92]].forEach((q, i) => c.pop(P.balao(c.ator, q[1], { size: q[4], cor: "#fff4c2" }), q[2], q[3], { em: q[0], ate: q[5], s: 1, r: i % 2 ? 2 : -2, bob: 3 }));
return (T) => {
  luz(T);
  const sm = Sm(T);
  mon.setAttribute("transform", `translate(${(1500 - (sm - 1) * 90).toFixed(1)} ${(CH - 150 * sm - 30 + 6 * Math.sin(T * 3)).toFixed(1)}) scale(${sm.toFixed(3)})`);
  mon.set(T, [-1, 0.1], 0.1 + sm * 0.2, 6 + sm * 8);
  const S = Sh(T);
  const anda = passos.some((p) => T > p && T < p + 0.5);
  const ph = T * 12;
  g.pose({ T, x: xH(T), y: CH - 256 * S, s: S, chao: CH, passo: anda ? ph : undefined, passada: anda ? 50 : 0, ...h(T), mao: m(T), look: [0.95, -0.2], semGotas: true });
};
