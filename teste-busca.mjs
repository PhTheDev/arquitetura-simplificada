// node teste-busca.mjs
import assert from "node:assert/strict";
import { buscar } from "./lib/buscar.ts";

const itens = [
  { titulo: "Do clique à tela", categoria: "Fundamentos", href: "/a", texto: "DNS e banco" },
  { titulo: "Banco de dados", categoria: "Dados", href: "/b", texto: "" },
];
const hrefs = (termo) => buscar(itens, termo).map((i) => i.href);

assert.deepEqual(hrefs(""), ["/a", "/b"]);
assert.deepEqual(hrefs("CLIQUE a tela"), ["/a"]); // ignora acento e caixa
assert.deepEqual(hrefs("banco"), ["/b", "/a"]); // título primeiro
assert.deepEqual(hrefs("dns fundamentos"), ["/a"]);
assert.deepEqual(hrefs("xyz"), []);
console.log("busca ok");
