import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("guidance editorial rhythm does not inherit legacy sequence height",()=>{
const css=readFileSync("src/components/public/GreenHopeGuide.module.css","utf8");
assert.match(css,/min-height: 0/);
assert.match(css,/margin-block: 1rem 1\.5rem/);
assert.match(css,/summary \{ min-height: 44px/);
assert.match(css,/summary:focus-visible/);
});
test("public story text serves real users and preserves voluntary roles",()=>{
const page=readFileSync("src/app/urban-family-farm/page.jsx","utf8");
assert.doesNotMatch(page,/Schválený obrazový master|podle věku/);
assert.match(page,/role si domlouváme společně/);
assert.match(page,/zkušenosti různých generací/);
});
