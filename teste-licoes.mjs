// node teste-licoes.mjs
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { aprofundar } from "./lib/aprofundar.ts";
import { categorias } from "./lib/categorias.ts";
import { historias } from "./lib/historias.ts";

const arquivos = readdirSync("lib/licoes").filter((f) => !["index.ts", "tipos.ts"].includes(f));
const modulos = await Promise.all(arquivos.map((f) => import(`./lib/licoes/${f}`)));
const licoes = modulos.flatMap((m) => Object.values(m).flat());
const slugs = licoes.map((l) => l.slug);
const noMenu = categorias.flatMap((c) => c.topicos).flatMap((t) => (t.href ? [t.href.replace("/licoes/", "")] : []));

assert.equal(new Set(slugs).size, slugs.length, "slug repetido");
assert.equal(new Set(noMenu).size, noMenu.length, "lição repetida no menu");
for (const s of slugs) assert.ok(noMenu.includes(s), `${s} não está no menu`);
for (const s of noMenu) assert.ok(slugs.includes(s) || existsSync(`app/licoes/${s}/page.tsx`), `${s} está no menu, mas não existe`);
assert.deepEqual(Object.keys(historias).sort(), [...noMenu].sort(), "toda lição do menu precisa de uma história");
assert.deepEqual(Object.keys(aprofundar).sort(), [...noMenu].sort(), "toda lição do menu precisa de materiais para se aprofundar");
for (const [s, m] of Object.entries(aprofundar)) assert.ok(m.length > 0 && m.every((x) => x.href.startsWith("https://")), `${s}: material faltando ou sem https`);
for (const l of licoes) {
  // toda parte precisa ter um passo: clicar nela leva a algum lugar
  const usadas = [...new Set(l.passos.map((p) => p.parte))].sort();
  assert.deepEqual(usadas, l.partes.map((_, i) => i), `${l.slug}: partes sem passo ou passo sem parte`);
}
console.log(`${licoes.length} lições ok`);
