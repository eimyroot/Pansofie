import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathMatches } from "../src/domain/public-route-state.js";
const read=p=>readFileSync(p,"utf8");
test("PORTAL06 preserves upstream exact slash normalization and segment matching",()=>{
 for(const [path,href,expected] of [["/projekty/","/projekty",true],["/projekty///","/projekty",true],["/projekty/detail","/projekty",true],["/projektyx","/projekty",false],["/projekty","/",false],["/","/",true],["","/",false]])assert.equal(pathMatches(path,href),expected);
 const header=read("src/components/public-v2/PublicHeaderV2.jsx");
 assert.match(header,/pathMatches\(currentPath, group.href\)/);
 assert.match(header,/const current = href => pathMatches/);
 assert.match(header,/details name|name="pansofie-public-menu"/);
});
test("PORTAL06 upstream accessible floating native anchor is shared in both shells",()=>{
 for(const path of ["src/components/public/PublicShell.jsx","src/components/public-v2/PublicShellV2.jsx"]){const s=read(path);assert.match(s,/id="ps2-top" tabIndex=/);assert.match(s,/<PublicBackToTop\/>/)}
 assert.match(read("src/components/public-v2/PublicBackToTop.jsx"),/href="#ps2-top" aria-label="Zpět nahoru"/);
 const css=read("src/app/pansofie-v2.css");assert.match(css,/overscroll-behavior:contain/);assert.match(css,/Floating return-to-top control/);assert.match(css,/prefers-reduced-motion/);
});
test("PORTAL06 no protected GO/auth file changes; remote UX source plan retained",()=>{
 const hashes={"src/app/login/page.jsx":"74ac7b6f63c3b8bb6ad9bdb3d27d5cb8269bda2e6f9b0280ba10e9817a505a06","src/components/experiences/GoWorkspace.jsx":"fc3d530d9920f9421d4d050f6cd176b65b0f8453975ecd877e1074e4394cf1d4"};
 for(const [path,expected] of Object.entries(hashes))assert.equal(createHash("sha256").update(readFileSync(path)).digest("hex"),expected);
 assert.match(read("docs/UX_EVOLUTION_PLAN_20261021.md"),/Mockup 01 wins/);
});
