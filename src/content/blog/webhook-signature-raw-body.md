---
title: "Webhook Signature Failing? Verify the Raw Body"
seoTitle: "Webhook Signature Verification Failed? Check the Raw Body"
description: "Webhook signature verification failing in Express? Verify the raw request bytes, not re-serialised JSON, with tested GitHub and Stripe style code."
author: "Rudresh Oza"
published: "2026-12-31"
updated: "2026-12-31"
category: "Full-stack development"
tags: [Webhooks, Node.js, Express, API security, Full-stack]
primaryKeyword: "webhook signature verification failed"
secondaryKeywords:
  - Express raw body webhook
  - express.raw vs express.json
  - Stripe webhook signature error
  - GitHub X-Hub-Signature-256 verification
  - timingSafeEqual webhook
  - webhook replay protection
cover: /blog/webhook-signature-raw-body/cover.png
coverAlt: "Two JSON payloads that look the same but differ in bytes, so only one produces a matching webhook signature"
draft: false
references:
  - title: "GitHub: validating webhook deliveries"
    url: https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
  - title: "GitHub: best practices for using webhooks"
    url: https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks
  - title: "Stripe: receive events and verify signatures"
    url: https://docs.stripe.com/webhooks/signatures
  - title: "Express: express.json and express.raw"
    url: https://expressjs.com/en/api/express/
  - title: "OWASP: webhook security cheat sheet"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html
---

The secret is correct. The algorithm is HMAC SHA-256. Your unit test passes. In production, the same endpoint answers `401` to real deliveries.

A common cause sits one line above your route: a JSON parser. It reads the request, hands you a tidy object, and the exact bytes the sender signed are gone.

This article reproduces that failure in Express, fixes it, and then covers the checks that a matching signature does not give you.

## A signature covers bytes, not JSON

A webhook signature is usually an HMAC. The sender runs a hash over the request body using a secret that both sides know, and puts the result in a header. You run the same calculation and compare.

The input to that calculation is a sequence of bytes. These two bodies mean the same thing to your code:

```json
{"id":"evt_3","amount":10.00}
{"id":"evt_3","amount":10}
```

They produce completely different signatures. [Stripe's documentation](https://docs.stripe.com/webhooks/signatures) says any manipulation of the raw body makes verification fail, and OWASP's [webhook cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html) lists re-serialising, reordering fields and changing whitespace as ways to break it.

## The bug that passes your test

This is the version that looks reasonable:

```js
app.use(express.json());

app.post("/webhook", (req, res) => {
  const copy = Buffer.from(JSON.stringify(req.body));
  const ok = verifyGitHub(copy, req.get("x-hub-signature-256"), secret);
  res.sendStatus(ok ? 200 : 401);
});
```

`express.json()` parses the body into `req.body`. The handler turns that object back into text and signs the new text.

Whether it works depends entirely on how the sender formatted the JSON. If the original was compact, plain ASCII with simple numbers, `JSON.stringify` rebuilds it byte for byte and verification passes. A hand-written test fixture usually looks exactly like that.

The [example code](https://github.com/rudresh98/rudresh98.github.io/tree/master/examples/webhook-signature-raw-body) sends five signed payloads to three versions of the endpoint:

| Payload | Re-serialised | `express.raw` too late | `express.raw` first |
| --- | --- | --- | --- |
| Compact | 200 | 400 | 200 |
| Pretty-printed | 401 | 400 | 200 |
| Decimal amount `10.00` | 401 | 400 | 200 |
| Escaped unicode `Jos\u00e9` | 401 | 400 | 200 |
| Large integer | 401 | 400 | 200 |

Each failure has the same root. Whitespace disappears. `10.00` becomes `10`. The escape `\u00e9` becomes the character `é`. The integer `9007199254740993` is larger than JavaScript can hold exactly, so it comes back as `9007199254740992`.

The first row is the dangerous one. It is why this bug can ship.

![The signed bytes reach a JSON parser; signing the re-serialised copy fails, while verifying the raw buffer first succeeds](/blog/webhook-signature-raw-body/diagram.webp "1080x1350")

## Adding express.raw() is not enough

The usual advice is to use `express.raw()` on the webhook route, which gives you the body as a `Buffer`. The middle column of the table shows what happens when you do that and leave the global parser above it:

```js
app.use(express.json()); // runs first for every request

app.post("/webhook", express.raw({ type: "application/json" }), handler);
```

The global parser has already read the request stream. The second parser has nothing left to do, so `req.body` is still a parsed object. In the example, the handler checks `Buffer.isBuffer(req.body)` and answers `400`. Without that check, you would pass an object to `createHmac` and get a `TypeError`.

Order decides it. Register the webhook route before the global parser:

```js
app.post("/webhook", express.raw({ type: "application/json" }), handler);
app.use(express.json()); // everything else
```

If your framework setup makes ordering awkward, `express.json()` accepts a [`verify` option](https://expressjs.com/en/api/express/) that receives the raw buffer before parsing:

```js
app.use(
  express.json({
    verify: (req, res, buf) => {
      req.rawBody = buf;
    },
  }),
);
```

That keeps a copy of the body for every JSON request. For a single webhook path, the route-level parser is the tidier choice.

## Verify first, then parse

Here is the handler. Nothing reads a field from the payload until the signature has passed.

```js
function handler(req, res) {
  if (!Buffer.isBuffer(req.body))
    return res.status(400).send("expected a raw application/json body");
  if (!verifyGitHub(req.body, req.get("x-hub-signature-256"), secret))
    return res.status(401).send("bad signature");

  const event = JSON.parse(req.body.toString("utf8"));
  return res.status(200).json({ received: event.id });
}
```

The `Buffer` check also covers content type. GitHub lets you choose the content type for a webhook. If it is form-encoded and your parser expects `application/json`, `req.body` is not a buffer, and you get a clear `400`.

The verifier is short:

```js
import { createHmac, timingSafeEqual } from "node:crypto";

function safeEqual(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function verifyGitHub(rawBody, header, secret) {
  if (typeof header !== "string") return false;
  const digest = createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqual(header, `sha256=${digest}`);
}
```

Two details matter. GitHub [asks you not to compare signatures with `==`](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) and to use a constant-time function such as `crypto.timingSafeEqual`. That function throws when the two inputs differ in length, so check the length first.

GitHub also publishes a secret, a payload and the expected signature on the same page. Put them in a test. It tells you whether your calculation is right, separately from whether your server delivers the right bytes to it.

## Stripe-style signatures add a timestamp

Stripe's `Stripe-Signature` header looks like `t=<unix time>,v1=<hex>`. The signed text is the timestamp, a dot, then the raw body.

In production, use the official library. Its `constructEvent` function does this work, and it needs the same raw body. The manual version is still useful when you design your own webhooks, or want to understand an error:

```js
const expected = createHmac("sha256", secret)
  .update(`${timestamp}.`)
  .update(rawBody)
  .digest("hex");

if (!signatures.some((signature) => safeEqual(signature, expected)))
  return false;
return Math.abs(now - Number(timestamp)) <= toleranceSeconds;
```

Three rules from [Stripe's signature documentation](https://docs.stripe.com/webhooks/signatures):

- **Check the age.** The libraries allow five minutes by default. A tolerance of zero turns the check off.
- **Accept several `v1` values.** While you roll a secret, the header carries one signature per active secret.
- **Ignore other schemes.** Accepting `v0` opens the door to a downgrade.

The example's tests generate headers with the `stripe` package and check them against this function, including both edges of the five-minute window.

## A valid signature is not the whole job

A signature tells you who created the message and that it was not changed. It does not tell you that you have never seen it before.

**Deduplicate.** A captured delivery can be sent again: a GitHub signature carries no timestamp, and a Stripe one stays acceptable for the whole tolerance window. Stripe also retries on its own. Store the ID of each event you have processed, with a unique constraint, and skip repeats. For Stripe that is the event ID. GitHub sends an `X-GitHub-Delivery` header, and [a redelivery keeps the same value](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks). Making a handler safe to repeat is the same problem as with [AI agent tool calls](/blog/langgraph-idempotent-tool-calls/).

**Answer quickly.** GitHub expects a `2xx` within ten seconds. Verify, record the event, put the slow work on a queue, and respond.

**Do not assume order.** Stripe says events may arrive out of order. If order matters, fetch the current object from the API instead of trusting the sequence.

**Keep secrets out of logs.** Each endpoint has its own secret. Load it from configuration, and do not print it or the full signature header while debugging.

## When verification still fails

Work through these in order:

1. Is `Buffer.isBuffer(req.body)` true inside the handler?
2. Is this the secret for this endpoint and this environment? Stripe issues different secrets for test and live use, and the local CLI prints its own.
3. Does a proxy, API gateway or serverless adapter decode or rewrite the body before your code sees it?
4. Are you reading the right header? For GitHub, use `X-Hub-Signature-256`, not the older SHA-1 header.
5. With timestamped signatures, is the server clock correct?

For Stripe, the header may include a `payload` entry: the end of a SHA-256 digest of the body it signed. Compare it with a hash of the bytes you received to spot alterations without logging the payload. It is a debugging aid only, never a substitute for the signature.

## Limits and trade-offs

These tests sign their own requests on one machine. They prove how Express treats the body and that the verifier matches GitHub's published values and the Stripe library. They do not exercise a live account, a proxy or a serverless platform, and other frameworks read bodies differently.

A shared-secret signature also has a limit: anyone who holds the secret can create valid messages. Treat it like a password and rotate it when in doubt.

## Checklist before you ship a webhook

- The webhook route gets raw bytes, registered before any global parser.
- The signature is checked before the payload is parsed or used.
- The comparison is constant time and survives a missing or short header.
- A test uses a payload that is not compact JSON.
- Processed event IDs are stored, and repeats are skipped.
- Slow work happens after the response.

## FAQ

### Why does it work locally and fail with real events?

Check how your test builds the body. A fixture made with `JSON.stringify` survives being re-serialised, so it hides the bug. Sign a pretty-printed string instead.

### Can I sort the keys and re-serialise to make it match?

No. The sender signed particular bytes. Any rebuilt copy is a guess about them.

### Is HTTPS enough without a signature?

No. HTTPS protects the connection. It does not stop someone else from sending a request to your public URL.

## Try one payload

Add one test that signs `{"amount": 10.00}`, spaces included, and posts it to your endpoint. If it returns `401`, you have found this bug before a customer did.

## Keep reading

- [Your AI Agent Ran That Tool Twice](/blog/langgraph-idempotent-tool-calls/): making repeated work safe.
- Building an integration that has to be reliable? [Get in touch](/contact/).
