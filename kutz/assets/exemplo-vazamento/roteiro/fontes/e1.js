/* 2: ele atrás da cortina, com cabos e caixas; no palco, o melhor momento de todo mundo */
const W = c.mundo("teatro", {});
c.camera({ cy: 700, cx: 1200, z: [[132.18, 1.06], [137.3, 1.0, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 1240, 640, 132.18, 0.7);
/* cabos e caixas do bastidor, no lado esquerdo */
const cabos = el("g", { fill: "none", stroke: "#14021e", "stroke-width": 9, "stroke-linecap": "round" }, c.W.mid);
["M 40 -20 C 90 300, 160 400, 120 860", "M 170 -20 C 130 200, 240 500, 200 860", "M 280 -20 C 300 260, 250 560, 300 860"].forEach((d) => el("path", { d }, cabos));
const st = c.outro({ forma: "largo", liq: "rosa", nivel: 0.92, simples: false, pai: c.ator });
const st2 = c.outro({ forma: "alto", liq: "azul", nivel: 0.92, simples: false });
const R = rng(4);
const brilhos = [];
for (let i = 0; i < 18; i++) {
  const b = star4(c.ator, 0, 0, 12 + R() * 22, i % 3 ? "#ffe45c" : "#ffffff");
  brilhos.push({ b, x: 800 + R() * 900, y: 180 + R() * 400, f: 2 + R() * 4, d: R() * 6 });
}
const on = lane([[135.38, 0], [135.8, 1, "power2.out"]]);
const caixaA = P.caixa(c.ator, "", { w: 170, h: 130, cor: "#5a0a30", esc: "#3d0a24" });
caixaA.setAttribute("transform", `translate(230 ${CH + 30})`);
const caixaB = P.caixa(c.ator, "", { w: 130, h: 96, cor: "#7a0f3e", esc: "#5a0a30" });
caixaB.setAttribute("transform", `translate(258 ${CH - 82}) rotate(-6)`);
const g = c.heroi();
const h = humor([[132.18, "cansado"], [134.34, "chateado"], [135.4, "triste"]]);
return (T) => {
  ab(T);
  const a = on(T);
  brilhos.forEach((B) => B.b.setAttribute("transform", `translate(${B.x} ${B.y}) rotate(${(T * 60).toFixed(1)}) scale(${(a * (0.55 + 0.45 * Math.sin(T * B.f + B.d))).toFixed(3)})`));
  const fe = Math.abs(Math.sin(T * 5));
  st.pose({ T, x: 1000, y: CH - 256 * 0.92 - fe * 12 * a, s: 0.92, chao: CH, boca: 1, feliz: 1, lid: 0.1, abre: 0.3, rubor: 0.8, mao: GESTO.cima, rot: Math.sin(T * 5) * 4 * a, look: [0, 0] });
  st2.pose({ T, x: 1440, y: CH - 256 * 0.92 - (1 - fe) * 12 * a, s: 0.92, chao: CH, boca: 1, lid: 0.1, rubor: 0.5, mao: GESTO.aberto, rot: -Math.sin(T * 5) * 3 * a, look: [-0.4, 0] });
  const S = 1.2;
  g.pose({ T, x: 560, y: CH - 256 * S + 60, s: S, chao: CH + 60, ...h(T), look: [0.95, -0.15], mao: GESTO.peito, semGotas: true });
};
