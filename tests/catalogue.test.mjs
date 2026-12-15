import test from "node:test";
import assert from "node:assert/strict";
import { products, priceLabel } from "../app/shop.ts";

test("product routes and saved names uniquely identify items", () => {
  for (const key of ["slug", "name"]) {
    const keys = products.map(p => p[key].trim().toLowerCase());
    assert.ok(keys.every(Boolean));
    assert.equal(new Set(keys).size, products.length);
  }
  for (const { slug } of products) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("catalogue matches storefront price promises and category filters", () => {
  assert.deepEqual(new Set(products.map(p => p.cat)), new Set([1, 2, 3]));
  for (const [category, minimum] of [[1, 18], [2, 50]]) {
    const group = products.filter(p => p.cat === category);
    assert.equal(Math.min(...group.map(p => p.price)), minimum);
    for (const p of group) {
      assert.ok(Number.isSafeInteger(p.price));
      assert.equal(priceLabel(p), "From ₹" + p.price);
    }
  }
  for (const p of products.filter(p => p.cat === 3)) {
    assert.equal(p.price, null);
    assert.equal(priceLabel(p), "Price on enquiry");
  }
});
