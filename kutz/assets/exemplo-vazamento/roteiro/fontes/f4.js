/* comprar tempo: a ampulheta fica entre os dois e o espaço vai abrindo */
const W = c.mundo("sala", { janela: 1400 });
c.camera({ cy: 700, z: [[212.81, 1.04], [227.45, 1.0, "power1.inOut"]] });
const CH = W.chao;
const luz = luzSolucao(c, 960, -140, 212.97, { forca: 0.7 });
const asker = c.outro({ forma: "alto", liq: "azul", nivel: 0.8, simples: false });
const cx = P.caixa(c.ator, "", { w: 190, h: 130 });
const am = P.ampulheta(c.ator);
c.trilha(am, { x: 960, y: lane([[215.3, -300], [215.75, 560, "back.out(1.5)"]]), r: lane([[215.3, 180], [215.75, 0, "back.out(1.5)"]]), s: 1.2, o: (T) => (T > 215.3 ? 1 : 0) });
const g = c.heroi();
const h = humor([[212.81, "normal"], [213.3, "surpreso"], [214.1, "sorriso"], [217.05, "falando"], [218.8, "sorriso"], [221.61, "alivio"], [223.5, "decidido"], [226.2, "orgulho"]]);
const m = gestos([[212.81, "repouso"], [214.1, "peito"], [217.1, "pega"], [219, "quadril"], [223.5, "cabeca"], [226, "quadril"]]);
c.pop(P.balao(c.ator, "DEIXA EU TE RESPONDER DEPOIS", { size: 44, cor: "#fff4c2" }), 650, 330, { em: 217.05, ate: 219.0, s: 1 });
/* o tempo volta: moedinhas de ouro voam da ampulheta para ele */
[219.6, 219.85, 220.1, 220.35, 220.6, 220.85].forEach((em, i) => {
  const d = gotaDesenho(c.ator, 1.5);
  c.voa(d, [960, 640], [480, 560], { em, ate: em + 0.55, ease: "power2.in", arco: 120 + i * 18, some: em + 0.55 });
});
const hA = humor([[212.81, "normal"], [218.3, "sorriso"]]);
const xA = lane([[212.81, 1440], [221.61, 1440], [223.4, 1620, "power2.inOut"]]);
const xH = lane([[212.81, 470], [221.61, 470], [223.4, 330, "power2.inOut"]]);
const u = lane([[215.8, 0], [226.8, 1, "none"]]);
return (T) => {
  luz(T);
  am.setU(u(T));
  const S = 1.06;
  g.pose({ T, x: xH(T), y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, T > 215.4 && T < 217 ? -0.5 : -0.05] });
  const xa = xA(T);
  asker.pose({ T, x: xa, y: CH - 256 * 1.04, s: 1.04, chao: CH, ...hA(T), look: [-0.9, 0], maoCena: { e: [xa - 120, CH - 300], d: [xa - 120, CH - 240] } });
  cx.setAttribute("transform", `translate(${(xa - 170).toFixed(1)} ${(CH - 300).toFixed(1)}) rotate(-4)`);
};
