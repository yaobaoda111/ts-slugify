import { slugify } from "./slugify.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("basic", () => {
  assert.equal(slugify("  Hello, World!  "), "hello-world");
  assert.equal(slugify("a__b--c"), "a-b-c");
});
