/* 5: seis da manhã, o despertador grita, a mão vem da coberta e cala. Segunda. Amanhã */
const W = c.mundo("quarto", { janela: 1160 });
c.camera({ cy: 760, z: [[289.66, 1.0], [300.34, 1.08, "power1.inOut"]] });
const CH = W.chao;
const ab = abre(c, 900, 640, 289.66, 0.7);
const cam = P.cama(c.ator);
cam.setAttribute("transform", `translate(760 ${CH})`);
const g = c.heroi();
const cob_ = P.cobertor(c.ator);
cob_.setAttribute("transform", `translate(760 ${CH - 30})`);
const rel = P.relogio(c.ator);
const toca = lane([[294.66, 0], [295.0, 1], [296.02, 1], [296.06, 0]]);
c.trilha(rel, { x: (T) => 1370 + toca(T) * 7 * Math.sin(T * 80), y: (T) => CH - 150 + toca(T) * 4 * Math.cos(T * 71), r: (T) => toca(T) * 4 * Math.sin(T * 57), s: lane([[294.5, 0], [294.8, 1.1, "back.out(2)"], [296.02, 1.1], [296.18, 0.72, "power4.out"], [296.5, 0.9, "back.out(3)"]]), o: (T) => (T > 294.5 ? 1 : 0) });
const sn = P.palavra(c.ator, "SONECA", { size: 80 });
c.pop(sn, 1370, CH - 370, { em: 296.02, ate: 297.0, s: 1, r: -4 });
const c1 = P.calendario(c.ator, "SEGUNDA", { size: 44 });
c.pop(c1, 1040, 400, { em: 297.14, s: 1.05, r: -5, bob: 4 });
const c2 = P.calendario(c.ator, "AMANHÃ", { size: 50, cor: "#7a1250" });
c.pop(c2, 1440, 380, { em: 298.9, s: 1.05, r: 4, bob: 4 });
const h0 = humor([[289.66, "dormindo"], [294.75, "medo"], [296.1, "cansado"], [297.1, "dormindo"], [298.9, "cansado"], [299.8, "dormindo"]]);
const bat = lane([[295.72, 0], [296.0, 1, "power2.in"], [296.4, 1], [296.8, 0, "power2.out"]]);
return (T) => {
  ab(T);
  const S = 0.82;
  const X = 580;
  const y = CH - 248 + Math.sin(T * 1.6) * 3;
  const b = bat(T);
  g.pose({ T, x: X, y, s: S, rot: 66, ...h0(T), look: [0.3, -0.2], semGotas: true, sombra: false, semLuz: true, pes: [[900, CH - 80], [900, CH - 60]], maoCena: { e: [X - 170, CH - 318], d: [1140 + b * 200, CH - 170 - b * 40] } });
};
