/* ele estica, a primeira rachadura vira fio de ouro e o pingo de solda abre o capítulo 2 */
const W = c.mundo("escritorio", { janela: 1180 });
c.camera({ cy: 640, cx: 760, z: [[121.99, 1.0], [126.1, 1.05, "power1.inOut"], [127.0, 1.26, "power2.inOut"], [130, 1.1, "power1.inOut"], [132.18, 1.3, "power2.in"]] });
const CH = W.chao;
const luz = luzSolucao(c, 760, -120, 121.99, { forca: 0.75 });
const X = 760;
const Sz = lane([[121.99, 0.84], [126.5, 0.84], [127.6, 1.2, "back.out(2)"]]);
const col = c.outro({ forma: "alto", liq: "verde", nivel: 0.8, simples: false });
const g = c.heroi();
const h = humor([[121.99, "normal"], [123.99, "sorriso"], [126.5, "orgulho"], [129.6, "feliz"]]);
const m = gestos([[121.99, "peito"], [125.2, "repouso"], [127.2, "quadril"], [128.8, "pega"]]);
const hC = humor([[121.99, "normal"], [128.8, "feliz"]]);
const mC = gestos([[121.99, "repouso"], [128.9, "aponta"]]);
/* brilho no fio de ouro */
const faisca = el("g", {}, c.ator);
star4(faisca, 0, 0, 90, "#ff8a12");
star4(faisca, 0, 0, 58, "#fffbe0");
const fX = (T) => X - 104 * Sz(T);
const fY = (T) => CH - 256 * Sz(T) + 70 * Sz(T);
c.trilha(faisca, { x: fX, y: fY, r: (T) => T * 160, s: lane([[126.1, 0], [126.4, 1.2, "back.out(3)"], [127.0, 0, "power2.in"]]), o: (T) => (T >= 126.1 && T < 127 ? 1 : 0) });
/* o pingo */
const Xp = X - 104 * 1.2;
const Yp = CH - 256 * 1.2 + 90 * 1.2;
c.gota(Xp, Yp, CH + 18, 130.9, { s: 1.7 });
const cob = cobre(c, Xp, CH + 10, 131.45, 132.18);
return (T) => {
  luz(T);
  const S = Sz(T);
  g.pose({ T, x: X, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: [0.9, -0.1] });
  col.pose({ T, x: 1330, y: CH - 256 * 1.04 - 30, s: 1.04, chao: CH, ...hC(T), mao: mC(T), flip: -1, look: [0.9, 0] });
  cob(T);
};
