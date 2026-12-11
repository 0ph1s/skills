/* 3: exausto no sofá, alguém chega com uma caixa e a boca dele responde sozinha */
const W = c.mundo("sala", { janela: 1320 });
c.camera({ cy: 760, z: [[186.09, 1.0], [194.89, 1.07, "power1.inOut"]], x: [[186.09, 0], [190.8, 0], [192.2, -60, "power2.inOut"]] });
const CH = W.chao;
const ab = abre(c, 900, 640, 186.09, 0.7);
const sof = P.sofa(c.ator);
sof.setAttribute("transform", `translate(800 ${CH - 20})`);
const g = c.heroi();
const h = humor([[186.09, "cansado"], [187.7, "chateado"], [190.1, "cansado"], [191.3, "surpreso"], [192.33, "cansado"], [192.9, "forcado"]]);
const m = gestos([[186.09, "repouso"], [193.5, "ombros"]]);
const asker = c.outro({ forma: "alto", liq: "azul", nivel: 0.8, simples: false });
const cx = P.caixa(c.ator, "", { w: 190, h: 130 });
const hA = humor([[190.89, "sorriso"], [193.8, "feliz"]]);
const xA = lane([[190.6, 2200], [191.7, 1450, "power2.out"]]);
c.pop(P.balao(c.ator, "CLARO!", { size: 64, cor: "#fff4c2" }), 980, 330, { em: 193.53, s: 1, r: -3 });
const z = el("g", { fill: "#ffffff", "font-family": "Montserrat", "font-weight": 800 }, c.ator);
const zs = [0, 1, 2].map((i) => {
  const t = el("text", { "font-size": 40 + i * 14, x: 0, y: 0, opacity: 0 }, z);
  t.textContent = "z";
  return t;
});
return (T) => {
  ab(T);
  zs.forEach((Z, i) => {
    const u = ((T * 0.8 + i * 0.33) % 1);
    const on = T < 190.6;
    Z.setAttribute("opacity", on ? (1 - u).toFixed(2) : 0);
    Z.setAttribute("transform", `translate(${(960 + u * 90 + i * 8).toFixed(1)} ${(460 - u * 160).toFixed(1)})`);
  });
  const S = 1.0;
  g.pose({ T, x: 800, y: CH - 300, s: S, rot: T < 190.9 ? 7 : 2, ...h(T), mao: m(T), look: T < 190.8 ? [0, 0.3] : [0.9, -0.1], pes: [[735, CH + 60], [865, CH + 60]], chao: null, semGotas: true, sombra: false });
  const ph = T * 7;
  const anda = T < 191.7;
  const xa = xA(T);
  asker.pose({ T, x: xa, y: CH - 256 * 1.04 - (anda ? Math.abs(Math.sin(ph)) * 8 : 0), s: 1.04, chao: CH, passo: anda ? ph : undefined, passada: anda ? 40 : 0, ...hA(T), look: [-0.9, 0], maoCena: { e: [xa - 120, CH - 300], d: [xa - 120, CH - 240] } });
  cx.setAttribute("transform", `translate(${(xa - 170).toFixed(1)} ${(CH - 300).toFixed(1)}) rotate(-4)`);
};
