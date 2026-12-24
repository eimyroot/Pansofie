import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { PUBLIC_NAV_V2, PUBLIC_FOOTER_V2 } from "../src/domain/pansofie-public-v2.js";
const r=p=>readFileSync(p,"utf8");
test("public nav has valid distinct destinations, not paused blog or gated GO",()=>{
 const routes=PUBLIC_NAV_V2.flatMap(g=>g.items.map(x=>x.href));
 assert.equal(routes.length,new Set(routes).size);
 for(const href of routes) assert.ok(existsSync("src/app"+href+"/page.jsx"),href);
 assert.ok(routes.includes("/partneri"));assert.ok(routes.includes("/pro-koho"));assert.ok(routes.includes("/jak-to-funguje"));
 assert.ok(!routes.includes("/blog"));assert.ok(!routes.includes("/pansofie-go"));
});
test("shared footer covers original institutional trust and discovery routes",()=>{
 const routes=PUBLIC_FOOTER_V2.flatMap(([,links])=>links.map(x=>x[0]));
 assert.equal(routes.length,new Set(routes).size);
 for(const href of routes) assert.ok(existsSync("src/app"+href+"/page.jsx"),href);
 for(const href of ["/mapa-kolobehu","/instituce","/osobni-rust","/podminky","/cookies","/pravidla-komunity","/pristupnost","/bezpecnost"]) assert.ok(routes.includes(href));
 assert.ok(!routes.includes("/blog"));
});
test("same actual chrome in two shell families, original special illustrated footer shares routes",()=>{
 for(const file of ["src/components/public/PublicShell.jsx","src/components/public-v2/PublicShellV2.jsx"]){
  const source=r(file);assert.match(source,/<PublicHeaderV2 currentPath=/);assert.match(source,/<PublicFooterV2 currentPath=/);assert.doesNotMatch(source,/pw-brand__mark|PUBLIC_NAV_GROUPS/);
 }
 for(const file of ["src/components/public-v2/PublicFooterV2.jsx","src/app/jak-to-funguje/HowFooterW215.jsx"]) assert.match(r(file),/PUBLIC_FOOTER_V2.map/);
 assert.match(r("src/components/public-v2/PublicHeaderV2.jsx"),/<BrandLockupV2 currentPath/);
 assert.match(r("src/app/jak-to-funguje/how-w214.css"),/w215-how-footer-landscape.webp/);
});

test("approved project photo leads the editorial hero while actual relational flow remains",()=>{
  const story=r("src/components/public/ProjectVisualStoryPage.jsx");
  assert.match(story,/heroDocumentary/);assert.match(story,/pw-project-hero-photo/);assert.match(story,/pw-project-flow/);
  assert.match(story,/PansofieVisualEngine mode="flow"/);
  for(const [route,asset] of [["green-hope","green-hope"],["urban-family-farm","urban-farm"]]){
    const source=r("src/app/"+route+"/page.jsx");
    assert.ok(source.includes('heroDocumentary documentaryImage="/assets/current/mockup01/'+asset+'.webp"'));
    assert.doesNotMatch(source,/Schválený obrazový master/);
  }
});
