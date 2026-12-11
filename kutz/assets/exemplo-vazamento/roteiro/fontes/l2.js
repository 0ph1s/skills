/* ele vira para quem assiste: qual dos sete? Os comentários sobem em balões e ele lê todos */
const W = c.mundo("vale", { sol: 400, alto: false });
c.camera({ cx: 960, cy: 620, z: [[506.74, 1.0], [508.3, 1.08, "power2.inOut"], [514.42, 1.12, "power1.inOut"]] });
const CH = W.chao;
const S = 1.3;
const X = 620;
const y0 = CH - 256 * S + 40;
const R = rng(8);
const tx = ["O 1", "O 3!", "O 7", "O 4...", "O 5", "O 2", "O 6", "OS 7"];
tx.forEach((t, i) => {
  const b = P.balao(c.ator, t, { size: 46, cor: i % 2 ? "#fff4c2" : "#ffffff", w: 170, h: 96 });
  const x = 1060 + (i % 3) * 270 + R() * 40;
  const em = 511.5 + i * 0.3;
  c.trilha(b, { x, y: lane([[em, 1200], [em + 2.4, 350 + ((i * 53) % 90), "power2.out"]]), s: 1, r: i % 2 ? 3 : -3, o: (T) => (T > em ? 1 : 0) });
});
const g = c.heroi();
const lv = P.livro(c.ator, { capa: "#256b45" });
const h = humor([[506.74, "normal"], [507.3, "surpreso"], [507.8, "sorriso"], [510.74, "falando"], [511.3, "sorriso"], [512.98, "orgulho"], [513.78, "feliz"]]);
const m = gestos([[506.74, "repouso"], [508.5, "acena"], [510.8, "repouso"], [512.9, "frente"]]);
return (T) => {
  g.pose({ T, x: X, y: y0, s: S, chao: CH + 40, ...h(T), mao: m(T), look: T < 511 ? [0, 0.1] : [0.95, -0.4], semGotas: true });
  const on = T > 512.9;
  lv.setAttribute("display", on ? "inline" : "none");
  lv.setAttribute("transform", `translate(${X} ${(y0 + 130).toFixed(1)}) scale(${Math.min(1, (T - 512.9) / 0.2).toFixed(2)})`);
};
