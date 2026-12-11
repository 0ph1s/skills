/* um não pequeno, e a pilha de defesa desaba sem ser usada. Terceira solda e pingo */
const W = c.mundo("sala", { janela: 1400 });
c.camera({ cy: 640, cx: 800, z: [[227.45, 1.0], [232.4, 1.04, "power1.inOut"], [233.2, 1.16, "power2.inOut"], [235.2, 1.16], [236.09, 1.3, "power2.in"]] });
const CH = W.chao;
const luz = luzSolucao(c, 960, -140, 227.45, { forca: 0.7 });
const asker = c.outro({ forma: "alto", liq: "azul", nivel: 0.8, simples: false });
const X = 620;
const S = 1.14;
const g = c.heroi();
const h = humor([[227.45, "normal"], [228.89, "decidido"], [229.6, "sorriso"], [232.65, "orgulho"]]);
const m = gestos([[227.45, "repouso"], [229.6, "pega"], [231.9, "quadril"]]);
const hA = humor([[227.45, "normal"], [230.2, "sorriso"]]);
const mA = gestos([[227.45, "repouso"], [230.3, "ombros"], [231.6, "repouso"]]);
c.pop(P.balao(c.ator, "NÃO, OBRIGADO", { size: 50, cor: "#fff4c2" }), 800, 330, { em: 229.61, ate: 232.5, s: 1, r: -2 });
/* pilha da defesa, entra e cai */
const pilha = el("g", {}, c.ator);
for (let i = 0; i < 9; i++) {
  const pp = P.papel(pilha, { w: 230, h: 120 });
  pp.setAttribute("transform", `translate(${(i % 2) * 14 - 7} ${-i * 44}) rotate(${((i * 37) % 9) - 4})`);
}
const xx = P.xis(c.ator);
c.trilha(pilha, { x: 1180, y: lane([[233.05, -360], [233.6, CH + 10, "power2.in"]]), s: lane([[234.6, 1], [234.9, 0, "power2.in"]]), r: lane([[234.1, 0], [234.9, 30, "power2.in"]]), o: (T) => (T > 233.05 && T < 234.9 ? 1 : 0) });
c.pop(xx, 1180, 560, { em: 233.9, ate: 234.9, s: 2.4 });
const fa = el("g", {}, c.ator);
star4(fa, 0, 0, 90, "#ff8a12");
star4(fa, 0, 0, 58, "#fffbe0");
const fx0 = X - 28 * S;
const fy0 = CH - 256 * S + 128 * S;
c.trilha(fa, { x: fx0, y: fy0, r: (T) => T * 160, s: lane([[232.65, 0], [232.95, 1.1, "back.out(3)"], [233.5, 0, "power2.in"]]), o: (T) => (T >= 232.65 && T < 233.5 ? 1 : 0) });
c.gota(fx0, fy0, CH + 18, 234.85, { s: 1.7 });
const cob = cobre(c, fx0, CH + 10, 235.36, 236.09);
const xA = lane([[227.45, 1440], [231.6, 1440], [232.8, 2300, "power2.in"]]);
return (T) => {
  luz(T);
  g.pose({ T, x: X, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, -0.05] });
  const xa = xA(T);
  const anda = T > 231.6;
  const ph = T * 8;
  asker.pose({ T, x: xa, y: CH - 256 * 1.04, s: 1.04, chao: CH, passo: anda ? ph : undefined, passada: anda ? 44 : 0, ...hA(T), mao: mA(T), look: [-0.9, 0] });
  cob(T);
};
