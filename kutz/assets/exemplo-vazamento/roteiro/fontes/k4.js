/* conquista: três atos, e cada um manda uma gota de volta pela rolha. Amanhece */
const W = c.mundo("vale", {});
c.camera({ cy: 760, z: [[477.62, 1.0], [488.42, 1.08, "power1.inOut"]] });
const CH = W.chao;
const S = 1.16;
const X = 960;
const y0 = CH - 256 * S;
const atos = [[482.18, 420, "visto"], [483.94, 960, "nao"], [485.46, 1500, "mont"]];
atos.forEach((q) => {
  let ob;
  if (q[2] === "visto") ob = P.visto(c.ator);
  else if (q[2] === "nao") ob = P.balao(c.ator, "NÃO", { size: 80, cor: "#fff4c2" });
  else ob = P.montanha(c.ator);
  const y = q[2] === "nao" ? 330 : 480;
  const x = q[2] === "nao" ? 1260 : q[1];
  c.pop(ob, x, y, { em: q[0], s: q[2] === "visto" ? 2 : 1.3, bob: 5 });
  const d = gotaDesenho(c.ator, 2);
  c.voa(d, [x, y + 60], [X, y0 - 250 * S], { em: q[0] + 0.45, ate: q[0] + 1.15, ease: "power2.inOut", arco: 150, some: q[0] + 1.15, s: [1, 0.5] });
});
const g = c.heroi();
const h = humor([[477.62, "normal"], [478.58, "decidido"], [481, "sorriso"], [482.98, "feliz"], [483.94, "orgulho"], [485.46, "decidido"], [487.38, "feliz"]]);
const m = gestos([[477.62, "repouso"], [478.6, "quadril"], [482.2, "aberto"], [483.9, "quadril"], [485.5, "aberto"], [487.4, "cima"]]);
return (T) => {
  g.pose({ T, x: X, y: y0, s: S, chao: CH, ...h(T), mao: m(T), look: [T < 483.5 ? -0.8 : T < 485.2 ? 0.5 : 0.9, -0.3], semGotas: true });
};
