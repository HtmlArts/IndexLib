import test from "node:test";
import assert from "node:assert/strict";
import { systemDesignBook } from "../src/seed/systemDesignBook.js";

test("seed contains exactly 114 ordered unique folios", () => {
  assert.equal(systemDesignBook.folios.length, 114);
  assert.deepEqual(
    systemDesignBook.folios.map((folio) => folio.order),
    Array.from({ length: 114 }, (_, index) => index),
  );
  assert.equal(new Set(systemDesignBook.folios.map((folio) => folio.id)).size, 114);
});

test("seed has the required handbook kind structure", () => {
  const counts = systemDesignBook.folios.reduce((acc, folio) => {
    acc[folio.kind] = (acc[folio.kind] || 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, {
    cover: 1,
    frontmatter: 1,
    contents: 1,
    divider: 10,
    topic: 100,
    backmatter: 1,
  });
});
