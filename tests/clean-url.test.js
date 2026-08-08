import test from "node:test";
import assert from "node:assert/strict";

import { cleanUrl, isTrackingParameter } from "../clean-url.js";

test("recognizes exact and prefixed tracking parameters", () => {
  assert.equal(isTrackingParameter("fbclid"), true);
  assert.equal(isTrackingParameter("UTM_Source"), true);
  assert.equal(isTrackingParameter("account_id"), false);
});

test("removes tracking parameters and preserves useful parameters", () => {
  const result = cleanUrl(
    "https://example.com/article?id=42&utm_source=newsletter&fbclid=abc#details"
  );

  assert.equal(result.cleanedUrl, "https://example.com/article?id=42#details");
  assert.deepEqual(result.removed, ["utm_source", "fbclid"]);
});

test("removes duplicate occurrences of a tracker", () => {
  const result = cleanUrl(
    "https://example.com/?utm_campaign=one&utm_campaign=two&query=hello"
  );

  assert.equal(result.cleanedUrl, "https://example.com/?query=hello");
  assert.deepEqual(result.removed, ["utm_campaign"]);
});

test("leaves an already clean link untouched", () => {
  const rawUrl = "https://example.com/search?q=privacy&page=2";
  const result = cleanUrl(rawUrl);

  assert.equal(result.cleanedUrl, rawUrl);
  assert.deepEqual(result.removed, []);
});

test("does not alter non-web or malformed addresses", () => {
  assert.deepEqual(cleanUrl("chrome://extensions"), {
    cleanedUrl: "chrome://extensions",
    removed: []
  });
  assert.deepEqual(cleanUrl("not a url"), {
    cleanedUrl: "not a url",
    removed: []
  });
});

test("matches tracking parameter names case-insensitively", () => {
  const result = cleanUrl("https://example.com/?GCLID=123&Item=book");

  assert.equal(result.cleanedUrl, "https://example.com/?Item=book");
  assert.deepEqual(result.removed, ["GCLID"]);
});
