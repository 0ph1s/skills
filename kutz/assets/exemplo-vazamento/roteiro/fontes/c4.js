/* o veredito: o cérebro ergue o carimbo devagar enquanto a pergunta fica no ar */
const W = c.mundo("cabeca", { seed: 2 });
c.camera({ cy: 700, z: [[59.6, 1.0], [68.71, 1.12, "power1.in"]] });
const CH = W.chao;
const pap = P.papel(c.ator, { w: 340, h: 300 });
pap.setAttribute("transform", `translate(960 ${CH + 20}) rotate(-3) scale(1.25 0.9)`);
const fic = c.heroi();
const b = c.cerebro();
const ca = P.carimbo(c.ator);
const hL = humor([[59.6, "normal"], [62.6, "decidido"], [66.3, "bravo"]]);
const sobe = lane([[59.6, 620], [62.5, 460, "power2.inOut"], [66.2, 330, "power1.inOut"], [68.4, 180, "power1.in"], [68.71, 300, "power4.in"]]);
const treme = lane([[64, 0], [68.5, 1, "power1.in"]]);
return (T) => {
  b.pose({ T, x: 420, y: 590, s: 1.5, chao: CH + 10, ...hL(T), look: [0.85, 0.55], maoD: [230 + 8 * treme(T) * Math.sin(T * 44), sobe(T) / 1.5 - 590 / 1.5 + 70], maoE: [-160, 40] });
  const md = b.maoCenaD;
  ca.setAttribute("transform", `translate(${(md[0] + 90).toFixed(1)} ${(md[1] - 20).toFixed(1)}) rotate(${(8 * treme(T) * Math.sin(T * 33)).toFixed(2)}) scale(1.5)`);
  fic.pose({ T, x: 1120, y: CH - 256 * 0.86 + 20, s: 0.86, chao: CH + 20, lid: T > 63 ? -0.3 : 0.12, brow: T > 63 ? -20 : -6, boca: T > 63 ? -0.5 : 0.1, abre: 0, look: [-0.8, -0.6], mao: GESTO.peito, semGotas: true });
};
