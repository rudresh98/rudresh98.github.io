import assert from "node:assert/strict";
import { test } from "node:test";
import Stripe from "stripe";
import { deliver, payloads, secret, sign } from "./send.mjs";
import { lateRawApp, rawFirstApp, reserialisingApp } from "./server.mjs";
import { verifyGitHub, verifyTimestamped } from "./signature.mjs";

test("matches the test values published by GitHub", () => {
  const header =
    "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17";
  const body = Buffer.from("Hello, World!");
  assert.ok(verifyGitHub(body, header, "It's a Secret to Everybody"));
});

test("rejects a changed body, a short header and a missing header", () => {
  const body = Buffer.from(payloads.compact);
  const header = sign(body);
  assert.ok(!verifyGitHub(Buffer.from(`${body} `), header, secret));
  assert.ok(!verifyGitHub(body, "sha256=abc", secret));
  assert.ok(!verifyGitHub(body, undefined, secret));
});

test("refuses a parsed object instead of bytes", () => {
  assert.throws(() => verifyGitHub({ id: "evt_1" }, "x", secret), TypeError);
});

test("re-serialising passes the compact payload and fails the rest", async () => {
  for (const [name, body] of Object.entries(payloads)) {
    const status = await deliver(reserialisingApp(secret), body);
    assert.equal(status, name === "compact" ? 200 : 401, name);
  }
});

test("a raw parser behind a global JSON parser never sees bytes", async () => {
  assert.equal(await deliver(lateRawApp(secret), payloads.compact), 400);
});

test("verifying the raw bytes accepts every payload", async () => {
  for (const [name, body] of Object.entries(payloads))
    assert.equal(await deliver(rawFirstApp(secret), body), 200, name);
});

test("a wrong signature and a form-encoded delivery are rejected", async () => {
  const app = () => rawFirstApp(secret);
  const forged = { "x-hub-signature-256": sign(payloads.compact, "other") };
  assert.equal(await deliver(app(), payloads.compact, forged), 401);
  const form = { "content-type": "application/x-www-form-urlencoded" };
  assert.equal(await deliver(app(), "payload=%7B%7D", form), 400);
});

test("agrees with headers produced by the stripe library", () => {
  const stripe = new Stripe("sk_test_placeholder");
  const payload = payloads["pretty-printed"];
  const now = 1_800_000_000;
  const header = stripe.webhooks.generateTestHeaderString({
    payload,
    secret,
    timestamp: now,
  });
  const body = Buffer.from(payload);
  assert.ok(verifyTimestamped(body, header, secret, { now }));
  assert.ok(!verifyTimestamped(body, header, "other", { now }));
  assert.ok(verifyTimestamped(body, header, secret, { now: now + 300 }));
  assert.ok(!verifyTimestamped(body, header, secret, { now: now + 301 }));
});

test("accepts any matching v1 during secret rotation, never v0", () => {
  const stripe = new Stripe("sk_test_placeholder");
  const payload = payloads.compact;
  const now = 1_800_000_000;
  const [t, v1] = stripe.webhooks
    .generateTestHeaderString({ payload, secret, timestamp: now })
    .split(",");
  const body = Buffer.from(payload);
  const rotated = `${t},v1=${"0".repeat(64)},${v1}`;
  assert.ok(verifyTimestamped(body, rotated, secret, { now }));
  const downgraded = `${t},${v1.replace("v1=", "v0=")}`;
  assert.ok(!verifyTimestamped(body, downgraded, secret, { now }));
});
