/* NÃO: o carimbo bate no quadro da palavra. Depois, os sete em fila e o último aceso */
c.mundo("cabeca", { seed: 4 });
c.camera({ cy: 620, z: [[68.71, 1.14], [69.2, 1.0, "power3.out"], [74.63, 1.05, "power1.inOut"]] });
c.treme([68.71], [54]);
const boom = impacts(c.ator, [68.71], [[960, 480]], { cores: ["#c2185b", "#ff4fb0", "#ffffff"], faiscas: ["#fff", "#ff9ad6", "#7df0ff", "#ffe14a"], n: 36, seed: 7 });
/* sete números em fila; a luz corre e para no último */
const nums = [];
for (let i = 0; i < 7; i++) {
  const x = 300 + i * 220;
  const n = P.palavra(c.ator, String(i + 1), { size: i === 6 ? 190 : 130 });
  const em = 69.5 + i * 0.1;
  c.pop(n, x, 560, { em, s: 1, bob: 3 });
  nums.push(n);
}
const anel = el("g", { opacity: 0, style: "mix-blend-mode:screen" }, c.W.near);
el("circle", { r: 260, fill: rad(c.bg, c.id + "-sp", 0, 0, 260, [[0, "#ff9a12", 0.95], [0.5, "#d0157a", 0.55], [1, "#d0157a", 0]]) }, anel);
const xan = lane([[70.3, 300], [71.35, 1620, "power2.inOut"]]);
const luzOn = lane([[70.2, 0], [70.4, 1]]);
return (T) => {
  boom.render(T);
  anel.setAttribute("opacity", luzOn(T));
  anel.setAttribute("transform", `translate(${xan(T).toFixed(1)} 560) scale(${(1 + (T > 71.35 ? 0.3 : 0) + 0.06 * Math.sin(T * 7)).toFixed(3)})`);
};
