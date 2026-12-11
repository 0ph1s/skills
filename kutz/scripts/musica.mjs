// Busca faixas longas no catálogo de música. O motor de áudio da skill media-use pega só o primeiro resultado,
// que costuma ter menos de 30 s; aqui dá para comparar a duração antes de escolher.
//
// node <plugin-cli.mjs> --script <esta skill>/scripts/musica.mjs --lib <heygen.mjs> listar lista.json "calm piano" "warm strings"
// node <plugin-cli.mjs> --script <esta skill>/scripts/musica.mjs --lib <heygen.mjs> baixar lista.json 0 assets/bgm/leito.mp3
//
// <heygen.mjs> fica em <plugin>/skills/media-use/audio/scripts/lib/heygen.mjs. Exige `hyperframes auth login`.
// A duração anunciada pode ser maior que a real: confira depois com ffprobe.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const iLib = args.indexOf("--lib");
if (iLib < 0) {
  console.error("faltou --lib <caminho de heygen.mjs>");
  process.exit(1);
}
const { heygenAuthHeaders, searchSounds, downloadTo } = await import(pathToFileURL(args[iLib + 1]).href);
args.splice(iLib, 2);
const [acao, arquivo, ...resto] = args;

if (acao === "listar") {
  const headers = heygenAuthHeaders();
  const todos = {};
  for (const q of resto) {
    const r = await searchSounds(q, "music", headers, { limit: 40 });
    for (const x of r) todos[x.audio_url] = { busca: q, duracao: Math.round(x.duration || 0), nome: x.name || x.title || "", url: x.audio_url };
    console.log(`${q}: ${r.length} faixas`);
  }
  const lista = Object.values(todos).sort((a, b) => b.duracao - a.duracao);
  writeFileSync(arquivo, JSON.stringify(lista, null, 1));
  lista.slice(0, 25).forEach((t, i) => console.log(`${i}\t${t.duracao}s\t${t.nome}\t${t.busca}`));
} else if (acao === "baixar") {
  const lista = JSON.parse(readFileSync(arquivo, "utf8"));
  const [indice, destino] = resto;
  mkdirSync(dirname(destino), { recursive: true });
  await downloadTo(lista[Number(indice)].url, destino);
  console.log(`ok: ${destino}`);
} else {
  console.error("use: listar <lista.json> <buscas...> | baixar <lista.json> <indice> <destino>");
  process.exit(1);
}
