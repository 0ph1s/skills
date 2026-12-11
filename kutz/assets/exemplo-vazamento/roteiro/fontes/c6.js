/* até o mais seguro: desfila de óculos escuros, e a trinca está lá atrás. A gota leva ao hábito 1 */
const W = c.mundo("ciano", { seed: 5 });
c.camera({ cy: 820, cx: 1040, z: [[74.63, 1.0], [78.35, 1.16, "power2.in"]] });
const CH = W.chao;
const S = 1.12;
const v = c.outro({ forma: "largo", liq: "azul", nivel: 0.86, simples: false });
const oc = P.oculos(v.slot);
oc.setAttribute("transform", "translate(2 -34) scale(1.12)");
const tr = el("g", { fill: "none", stroke: "#0d0a52", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, v.slot);
el("path", { d: "M -128 70 L -104 92 L -116 112 L -92 126 L -104 148" }, tr);
const xL = lane([[74.63, 520], [77.6, 1050, "power1.out"]]);
const h = humor([[74.63, "orgulho"], [76.31, "sorriso"], [77.3, "surpreso"]]);
const m = gestos([[74.63, "quadril"]]);
const X0 = 1050 - 128 * S;
const Y0 = CH - 256 * S + 110 * S;
c.gota(X0, Y0, CH + 16, 76.9, { s: 1.5, liq: "azul" });
const cob = cobre(c, X0, CH - 40, 77.7, 78.35);
return (T) => {
  const ph = (T - 74) * 6;
  const anda = T < 77.6;
  v.pose({ T, x: xL(T), y: CH - 256 * S - (anda ? Math.abs(Math.sin(ph)) * 8 : 0), s: S, rot: anda ? Math.sin(ph) * 3 : 0, chao: CH, passo: anda ? ph : undefined, passada: anda ? 38 : 0, ...h(T), mao: m(T), look: [0.7, 0] });
  cob(T);
};
