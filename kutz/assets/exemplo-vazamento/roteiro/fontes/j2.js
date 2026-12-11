/* postar e checar. O rosto dele copia o rosto de quem está olhando */
const W = c.mundo("profundo", { holo: 520, semHolofote: false });
c.camera({ cy: 680, x: [[407.8, 0], [412.9, 0], [413.6, -60, "power2.inOut"]], z: [[407.8, 1.0], [416.97, 1.06, "power1.inOut"]] });
const CH = W.chao;
const F = P.fone(c.ator, { w: 420, h: 700, tela: "#2f1274", casca: "#090125", rim: "#31a0cc" });
F.setAttribute("transform", `translate(1000 460) rotate(2)`);
/* a foto postada e os coraçõezinhos que não chegam */
const foto = el("g", {}, F.tela);
el("rect", { x: -150, y: -240, width: 300, height: 260, rx: 14, fill: "#673acb" }, foto);
const mini = c.outro({ pai: foto, forma: "redondo", liq: "ouro", nivel: 0.2, simples: true });
pill(F.tela, -60, 56, 160, 16, 0, "#31a0cc", 0.8);
pill(F.tela, -80, 92, 120, 14, 0, "#673acb", 1);
const cor = P.coracao(F.tela, "#3a2fa8");
cor.setAttribute("transform", "translate(-120 180) scale(1.1)");
const nm = P.palavra(F.tela, "0", { size: 64, prof: 0, cor: "#c9b8ff" });
nm.setAttribute("transform", "translate(-48 180)");
const g = c.heroi();
/* os três rostos: ele imita */
const ros = [[1500, 300, "alto", "verde"], [1680, 520, "largo", "rosa"], [1480, 740, "alto", "azul"]].map((q) => ({ v: c.outro({ forma: q[2], liq: q[3], nivel: 0.8 }), x: q[0], y: q[1] }));
const hO = [humor([[413, "normal"], [414.1, "bravo"], [415.5, "sorriso"]]), humor([[413, "normal"], [414.8, "feliz"], [416, "chateado"]]), humor([[413, "normal"], [415.3, "triste"]])];
const ent = lane([[413.1, 0], [413.5, 1, "back.out(1.6)"]]);
const h = humor([[407.8, "sorriso"], [408.92, "normal"], [410.76, "timido"], [411.64, "medo"], [413.13, "normal"], [414.2, "triste"], [414.85, "feliz"], [415.35, "triste"], [415.55, "sorriso"], [416.05, "chateado"]], 0.12);
const m = gestos([[407.8, "pega"], [409, "frente"], [413.2, "peito"]]);
c.pop(P.balao(c.ator, "FOI LEGAL?", { size: 50, cor: "#fff4c2" }), 400, 330, { em: 410.76, ate: 411.6, s: 1 });
c.pop(P.balao(c.ator, "ME SAÍ BEM?", { size: 50, cor: "#fff4c2" }), 420, 330, { em: 411.64, ate: 413, s: 1 });
const r = lane([[408.92, 0], [409.5, 1], [413, 1], [413.5, 0]]);
return (T) => {
  const S = 1.04;
  const u = ent(T);
  g.pose({ T, x: 430, y: CH - 256 * S, s: S, chao: CH, ...h(T), mao: m(T), look: T < 413 ? [0.95, -0.25 + 0.15 * Math.sin(T * 3)] : [0.95, Math.sin(T * 1.3) * 0.4], semGotas: true });
  mini.pose({ T, x: 0, y: -130, s: 0.42, chao: -30, boca: 0.9, lid: 0.15, mao: GESTO.cima, semPiscar: true, look: [0, 0] });
  ros.forEach((Q, i) => {
    Q.v.pose({ T, x: Q.x + (1 - u) * 800, y: Q.y, s: 0.72, chao: Q.y + 200, ...hO[i](T), look: [-0.9, 0], flip: -1 });
  });
};
