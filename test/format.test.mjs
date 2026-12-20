import assert from "node:assert/strict";
import { toMarkdownLink } from "../lib/format.js";

assert.equal(toMarkdownLink("Hello", "https://a.com/"), "[Hello](https://a.com/)");
assert.equal(toMarkdownLink("[WIP] test [1]", "https://a.com"), "[\\[WIP\\] test \\[1\\]](https://a.com)");
assert.equal(toMarkdownLink("a\\b", "https://a.com"), "[a\\\\b](https://a.com)");
assert.equal(toMarkdownLink("  a \n b  ", "https://a.com"), "[a b](https://a.com)");
assert.equal(toMarkdownLink("W", "https://en.wikipedia.org/wiki/Foo_(bar)"), "[W](https://en.wikipedia.org/wiki/Foo_%28bar%29)");
console.log("ok");
