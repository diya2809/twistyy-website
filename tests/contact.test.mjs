import test from "node:test";
import assert from "node:assert/strict";
import { whatsapp, instagram } from "../app/shop.ts";

test("public contact destinations and default greeting", () => {
  const url = new URL(whatsapp());
  assert.equal(url.origin + url.pathname, "https://wa.me/919016815103");
  assert.match(url.searchParams.get("text"), /Twistyy\.craft/);
  assert.equal(instagram, "https://www.instagram.com/twistyy.craft/");
});

test("WhatsApp preserves a single message including URL delimiters", () => {
  const note = "Pink & ivory + 50% #1\n₹100 🌷 फूल?text=gift";
  const url = new URL(whatsapp(note));
  assert.deepEqual([...url.searchParams], [["text", note]]);
  assert.equal(url.hash, "");
});

test("an incomplete emoji cannot break an order link", () => {
  const url = new URL(whatsapp("🌷 wrap \uD83C"));
  assert.equal(url.searchParams.get("text"), "🌷 wrap \uFFFD");
});
