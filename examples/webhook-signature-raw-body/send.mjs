import { createHmac } from "node:crypto";

export const secret = "test-secret-not-a-real-one";

export const payloads = {
  compact: '{"id":"evt_1","amount":10}',
  "pretty-printed": '{\n  "id": "evt_2",\n  "amount": 10\n}',
  "decimal amount": '{"id":"evt_3","amount":10.00}',
  "escaped unicode": '{"id":"evt_4","name":"Jos\\u00e9"}',
  "large integer": '{"id":"evt_5","ref":9007199254740993}',
};

export const sign = (body, key = secret) =>
  `sha256=${createHmac("sha256", key).update(body).digest("hex")}`;

/** Starts the app on a free port, posts one signed body, returns the status. */
export async function deliver(app, body, headers = {}) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  try {
    const { port } = server.address();
    const response = await fetch(`http://127.0.0.1:${port}/webhook`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-hub-signature-256": sign(body),
        ...headers,
      },
      body,
    });
    await response.arrayBuffer();
    return response.status;
  } finally {
    server.close();
  }
}
