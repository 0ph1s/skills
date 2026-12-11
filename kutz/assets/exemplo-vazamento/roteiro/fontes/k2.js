/* nenhum tem a ver com isso: as quatro palavras caem e são riscadas. São hábitos */
const W = c.mundo("noite", { lua: 300, alto: false });
c.camera({ cy: 720, z: [[460.3, 1.0], [467.61, 1.06, "power1.inOut"]] });
const CH = W.chao;
const itens = [[462.09, "TALENTO", 460, 420], [463.93, "APARÊNCIA", 1460, 420], [464.65, "SORTE", 460, 650], [465.45, "PERSONALIDADE", 1460, 650]];
itens.forEach((q) => {
  const b = P.tijolo(c.ator, q[1], { w: 90 + q[1].length * 36, size: 46, cor: "#5c3ab8", esc: "#3e1a91", rim: "#c9a8ff", tinta: "#ffffff" });
  c.cai(b, q[2], q[3], { em: q[0], d: 0.24, alto: 560, ate: 466.5 });
  const x = P.xis(c.ator);
  c.pop(x, q[2], q[3] - 4, { em: q[0] + 0.3, ate: 466.5, s: 1.8 });
});
const g = c.heroi();
const h = humor([[460.3, "normal"], [461.4, "sorriso"], [466.49, "orgulho"]]);
const m = gestos([[460.3, "repouso"], [462.1, "ombros"], [463, "repouso"], [463.9, "ombros"], [465, "repouso"], [466.5, "quadril"]]);
return (T) => {
  const S = 1.14;
  g.pose({ T, x: 960, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: [T > 465 ? 0.9 : T > 463.5 ? 0.9 : -0.9, -0.2], semGotas: true });
};
