import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const read=(p)=>readFileSync(p,"utf8");
const root="public/assets/brand-v2/editorial/";
const sha=(p)=>createHash("sha256").update(readFileSync(p)).digest("hex");
test("PORTAL-05 original W2.7 masters retain exact hashes",()=>{
 for(const [name,hash] of Object.entries({"project-digitalni-kompost.webp":"6910fcbd9b552755883713ba70b67b298373a6da3f400c05fcacacec105e4e23","project-labs.webp":"bf3fff8bc55891b3c698c1680791ec1cc8a3ee9adb1855d1b13505444ca4c10d","project-family-team.webp":"df3923e442de51430171285eb0ae232e4d51cbc0aa2d27746500d13f88d749cc","project-knowledge-exchange.webp":"1985564e67d630882417aba310b3c5da97798c4808a1bbe009d0df4f96f2d92e"}))assert.equal(sha(root+name),hash)
});
test("Compost detail explains local business to school, no live claims or forms",()=>{
 const s=read("src/app/digitalni-kompost/page.jsx");
 for(const word of ["blízkými školami","MODELOVÝ PŘÍKLAD","Žádné automatické párování","project-digitalni-kompost","Firma nabídne","Blízká škola","href=\"#jak-predani-probiha\"","id=\"jak-predani-probiha\"","href=\"/instituce\""])assert.ok(s.includes(word),word);
 assert.doesNotMatch(s,/<form|fetch\(|action=|reserve/i)
});
test("Home photo link uses original assets, matching occurs on detail only",()=>{
 const s=read("src/components/public-v2/HomePageV2.jsx");
 assert.match(s,/href: "\/digitalni-kompost"/);
 assert.match(s,/project-digitalni-kompost\.webp/);
 assert.match(s,/project-labs\.webp/);
 assert.match(s,/project-family-team\.webp/);
 assert.doesNotMatch(s,/id="jak-predani-probiha"/)
});
test("Network and projects display real source visuals as illustrative, not operational",()=>{
 const s=read("src/app/sit/page.jsx"),q=read("src/app/projekty/page.jsx"),i=read("src/app/instituce/page.jsx");
 assert.match(s,/project-knowledge-exchange\.webp/);
 assert.match(s,/nejen|nejedná se o skutečnou akci/);
 assert.match(q,/GATEWAY_IMAGES/);
 assert.match(q,/Ilustrační vizuály/);
 assert.match(i,/V zamýšleném prototypu může/);
});
