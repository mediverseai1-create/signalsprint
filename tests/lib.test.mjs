import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanDomain, fill, parseCsv, toCsv } from "../lib/text.ts";
import { isPrivate, safeFetch } from "../lib/safe-fetch.ts";
import { bearerMatches } from "../lib/secret.ts";

test("CSV parsing handles quotes, commas, newlines and BOM", () => {
  const rows = parseCsv('﻿Name,Email,Notes\r\n"Doe, Jane",j@x.co,"said ""hi""\nbye"\r\n\r\n');
  assert.deepEqual(rows, [{ name: "Doe, Jane", email: "j@x.co", notes: 'said "hi"\nbye' }]);
});
test("CSV export neutralises spreadsheet formulas", () => {
  assert.match(toCsv([{ a: "=HYPERLINK(1)", b: 'q"t' }]), /"'=HYPERLINK\(1\)","q""t"/);
});
test("template placeholders", () => {
  assert.equal(fill("Hi {{first_name}} at {{ company }}{{constructor}}", { first_name: "Sam", company: null }), "Hi Sam at ");
});
test("domain cleaning", () => {
  assert.equal(cleanDomain("https://www.Example.com/path"), "example.com");
  for (const bad of ["localhost", "127.0.0.1", "a b.com", ""]) assert.equal(cleanDomain(bad), null);
});
test("private addresses are blocked", async () => {
  for (const ip of ["127.0.0.1", "10.1.2.3", "169.254.169.254", "192.168.0.1", "::1", "::ffff:127.0.0.1", "fd00::1"]) assert.equal(isPrivate(ip), true, ip);
  assert.equal(isPrivate("8.8.8.8"), false);
  for (const u of ["http://127.0.0.1", "http://[::1]/", "file:///etc/passwd", "http://localhost", "http://example.com:8080"]) await assert.rejects(safeFetch(u), undefined, u);
});
test("admin secrets", () => {
  const s = "x".repeat(32);
  assert.equal(bearerMatches(`Bearer ${s}`, s), true);
  assert.equal(bearerMatches("Bearer nope", s), false);
  assert.equal(bearerMatches("Bearer ", ""), false);
});
