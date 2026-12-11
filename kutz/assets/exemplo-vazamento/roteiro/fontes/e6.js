/* diminua a corrida: a multidão some da pista; sobra ele e ele mesmo no mês passado */
const W = c.mundo("teatro", { semPlateia: true });
c.camera({ cy: 760, z: [[169.86, 1.0], [180.18, 1.06, "power1.inOut"]] });
const CH = W.chao;
Mundos.moldura(c, "#14021e", "#1c0326", "#470724", { alto: false });
const luz = luzSolucao(c, 960, -160, 170.02, { forca: 0.7 });
/* pista */
const faixa = el("g", {}, c.W.near);
for (let i = 0; i < 4; i++) {
  el("rect", { x: -300, y: CH + 28 + i * 58, width: 2520, height: 50, fill: i % 2 ? "#a31a4e" : "#7a0f3e" }, faixa);
  for (let k = 0; k < 14; k++) el("rect", { x: -300 + k * 200, y: CH + 50 + i * 58, width: 100, height: 6, rx: 3, fill: "#ffc98a", opacity: 0.8 }, faixa);
}
const R = rng(21);
const liqs = ["rosa", "verde", "azul", "roxo"];
const rivais = [];
for (let i = 0; i < 12; i++) {
  const pai = el("g", {}, c.ator);
  const s = 0.34 + (i % 3) * 0.06;
  const v = c.outro({ pai, forma: i % 2 ? "alto" : "largo", liq: liqs[i % 4], nivel: 0.9 });
  rivais.push({ pai, v, s, x0: -100 + R() * 800, faixa: i % 4, velo: 340 + R() * 300, ph: R() * 6, sai: 170.82 + R() * 1.2 });
}
const passado = c.outro({ forma: "redondo", liq: "cinza", nivel: 0.5, simples: false });
const g = c.heroi();
const h = humor([[169.86, "normal"], [170.3, "surpreso"], [171.5, "normal"], [172.3, "sorriso"], [175.2, "falando"], [176, "sorriso"], [178.9, "orgulho"]]);
const hP = humor([[172, "normal"], [176, "sorriso"]]);
const entra = lane([[172.3, -420], [173.5, 560, "power3.out"]]);
/* provas pequenas */
[[175.54, 960, 360, P.livro(c.ator)], [176.42, 1230, 420, P.balao(c.ator, "FALOU", { size: 54, cor: "#fff4c2" })], [177.46, 1520, 360, P.escudo(c.ator)]].forEach((q, i) => {
  c.pop(q[3], q[1], q[2], { em: q[0], s: i === 0 ? 0.9 : 1.05, bob: 5 });
  c.pop(P.visto(c.ator), q[1] + 84, q[2] - 74, { em: q[0] + 0.32, s: 1 });
});
return (T) => {
  luz(T);
  rivais.forEach((Q) => {
    const on = T < Q.sai + 0.6;
    Q.pai.setAttribute("display", on ? "inline" : "none");
    if (!on) return;
    const a = T - 169.86;
    const fora = Math.max(0, T - Q.sai);
    const x = Q.x0 + a * Q.velo + fora * fora * 3600;
    const ph = T * 14 + Q.ph;
    const yy = CH + 44 + Q.faixa * 42;
    Q.v.pose({ T, x, y: yy - 256 * Q.s, s: Q.s, chao: yy, passo: ph, passada: 60, boca: 0.8, lid: 0.2, look: [0.9, 0], semPiscar: true });
  });
  const S = 1.0;
  const xp = entra(T);
  passado.pose({ T, x: xp, y: CH + 60 - 256 * 0.86, s: 0.86, chao: CH + 60, ...hP(T), look: [0.9, 0], mao: GESTO.repouso });
  g.pose({ T, x: 960 - (T > 172.4 ? Math.min(1, (T - 172.4) / 0.8) * 0 : 0), y: CH + 60 - 256 * S, s: S, chao: CH + 60, ...h(T), look: T < 172.3 ? [0.9, 0] : T < 175 ? [-0.9, 0] : [0.8, -0.5], semGotas: true });
};
