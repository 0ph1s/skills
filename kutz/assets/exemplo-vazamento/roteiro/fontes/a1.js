/* close: a barriga cheia, o bichinho acorda e uma gota escapa sem ele notar */
c.mundo("noite", { alto: false, lua: 1500 });
c.camera({ cx: 430, cy: 640, z: [[0, 1.0], [6.08, 1.22, "power1.inOut"]] });
const g = c.heroi();
const h = humor([[0, "dormindo"], [0.5, "normal"], [1.7, "sorriso"], [3.4, "normal"]]);
const brilho = el("g", {}, c.ator);
star4(brilho, 0, 0, 44, "#fff6b0");
star4(brilho, 0, 0, 22, "#ffffff");
c.trilha(brilho, { x: 375, y: 618, r: (T) => T * 90, s: lane([[1.25, 0], [1.5, 1, "back.out(3)"], [2.1, 0, "power2.in"]]) });
return (T) => {
  g.pose({ T, x: 640, y: 440, s: 2.55, chao: 1120, ...h(T), look: [0.25 + 0.3 * Math.sin(T * 0.8), -0.2], semPiscar: T < 0.5 });
};
