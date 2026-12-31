import { createHmac, timingSafeEqual } from "node:crypto";

const hmac = (secret, ...parts) => {
  const mac = createHmac("sha256", secret);
  for (const part of parts) mac.update(part);
  return mac.digest("hex");
};

// timingSafeEqual throws when the lengths differ, so check that first.
function safeEqual(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function requireBytes(rawBody) {
  if (!Buffer.isBuffer(rawBody))
    throw new TypeError("rawBody must be the unparsed request bytes");
}

/** GitHub: X-Hub-Signature-256 is "sha256=" + HMAC(secret, body). */
export function verifyGitHub(rawBody, header, secret) {
  requireBytes(rawBody);
  if (typeof header !== "string") return false;
  return safeEqual(header, `sha256=${hmac(secret, rawBody)}`);
}

/** Stripe: Stripe-Signature is "t=<unix>,v1=<hex>[,v1=<hex>]" over "t.body". */
export function verifyTimestamped(
  rawBody,
  header,
  secret,
  { toleranceSeconds = 300, now = Math.floor(Date.now() / 1000) } = {},
) {
  requireBytes(rawBody);
  if (typeof header !== "string") return false;

  let timestamp;
  const signatures = [];
  for (const entry of header.split(",")) {
    const [key, value] = entry.split("=");
    if (key === "t") timestamp = value;
    if (key === "v1" && value) signatures.push(value);
  }
  if (!/^\d+$/.test(timestamp ?? "")) return false;

  const expected = hmac(secret, `${timestamp}.`, rawBody);
  // More than one v1 appears while a signing secret is being rotated.
  if (!signatures.some((signature) => safeEqual(signature, expected)))
    return false;
  return Math.abs(now - Number(timestamp)) <= toleranceSeconds;
}
