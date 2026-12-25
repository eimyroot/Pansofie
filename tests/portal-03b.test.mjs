import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("unsourced attributed quotation is marked as a contemporary project motto without changing visual selectors",()=>{
const p=readFileSync("src/components/public-v2/HomePageV2.jsx","utf8");
const c=readFileSync("src/app/pansofie-v2.css","utf8");
assert.match(p,/aria-label="Motto Pansofie"/);
assert.match(p,/MOTTO PANSOFIE/);
assert.doesNotMatch(p,/J\. A\. KOMENSKÝ/);
assert.equal((c.match(/\.ps2-mockup-hero__quote \.ps2-mockup-hero__motto-label/g)||[]).length,3);
});
