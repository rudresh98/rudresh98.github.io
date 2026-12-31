import express from "express";
import { verifyGitHub } from "./signature.mjs";

/** Verifies the bytes that arrived, then parses them. */
function handler(secret) {
  return (req, res) => {
    if (!Buffer.isBuffer(req.body))
      return res.status(400).send("expected a raw application/json body");
    if (!verifyGitHub(req.body, req.get("x-hub-signature-256"), secret))
      return res.status(401).send("bad signature");
    const event = JSON.parse(req.body.toString("utf8"));
    return res.status(200).json({ received: event.id });
  };
}

/** Broken: parses first, then signs a re-serialised copy. */
export function reserialisingApp(secret) {
  const app = express();
  app.use(express.json());
  app.post("/webhook", (req, res) => {
    const copy = Buffer.from(JSON.stringify(req.body));
    const ok = verifyGitHub(copy, req.get("x-hub-signature-256"), secret);
    res.sendStatus(ok ? 200 : 401);
  });
  return app;
}

/** Broken: express.raw() is too late once a global parser has run. */
export function lateRawApp(secret) {
  const app = express();
  app.use(express.json());
  app.post(
    "/webhook",
    express.raw({ type: "application/json" }),
    handler(secret),
  );
  return app;
}

/** Fixed: the webhook route is registered before the global JSON parser. */
export function rawFirstApp(secret) {
  const app = express();
  app.post(
    "/webhook",
    express.raw({ type: "application/json" }),
    handler(secret),
  );
  app.use(express.json());
  return app;
}
