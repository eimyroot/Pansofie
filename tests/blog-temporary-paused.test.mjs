import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const route = read("src/app/blog/page.jsx");

test("Public blog temporarily resolves to Next.js 404 while preserving its implementation", () => {
  assert.match(route, /import \{ notFound \} from "next\/navigation"/);
  assert.match(route, /blogTemporarilyHidden = true/);
  assert.match(route, /if \(blogTemporarilyHidden\) notFound\(\)/);
  assert.match(route, /robots: \{ index: false, follow: false \}/);
  assert.match(route, /const TOPICS = \[/);
});
test("Blog is absent from all public navigation and sitemap surfaces", () => {
  const paths = [
    "src/components/public/PublicShell.jsx",
    "src/components/public-v2/PublicFooterV2.jsx",
    "src/domain/pansofie-public-v2.js",
    "src/app/jak-to-funguje/HowFooterW215.jsx",
    "src/app/jak-to-funguje/page.jsx",
    "src/app/knihovna/page.jsx",
    "src/domain/site-metadata.js"
  ];
  for (const path of paths)
    assert.ok(!read(path).includes('"/blog"'), path + " must not link to the paused blog");
});
