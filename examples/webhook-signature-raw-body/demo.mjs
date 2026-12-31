import { deliver, payloads, secret } from "./send.mjs";
import { lateRawApp, rawFirstApp, reserialisingApp } from "./server.mjs";

const rows = [];
for (const [payload, body] of Object.entries(payloads)) {
  rows.push({
    payload,
    "re-serialised": await deliver(reserialisingApp(secret), body),
    "raw, too late": await deliver(lateRawApp(secret), body),
    "raw, first": await deliver(rawFirstApp(secret), body),
  });
}
console.table(rows);
