# Webhook signatures and the raw body

Code for the article "Webhook Signature Failing? Verify the Raw Body".

No accounts or real secrets are needed. The tests sign their own requests.

```bash
npm install
npm run demo
npm test
```

- `signature.mjs`: verifiers for GitHub and Stripe style headers
- `server.mjs`: two broken Express setups and the working one
- `send.mjs`: signs and delivers the sample payloads

Tested with Node.js 22.24.0, Express 5.3.0 and stripe 23.4.0.
