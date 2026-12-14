# Scam or Not?

A 2-minute, mobile-friendly browser game that teaches people to spot modern
scams: phishing, smishing, fake job offers, business email compromise, fake
checks, AI voice clones and crypto giveaways.

**Live:** https://aikyaam.github.io/scam-game/

Built for [poidh bounty #1586](https://poidh.xyz/base/bounty/1586).

## How it works

- 12 realistic, fictional scenarios (email, SMS, DMs, marketplace, voice, social).
- Choose **Scam** or **Legit**; every answer explains the red flags.
- Score and streak; a final rank from "Easy target" to "Scam-proof".
- Shareable 1200×630 result card (Web Share API or download).
- No sign-up, no wallet, no backend; everything is simulated.

## Run locally

```bash
python3 -m http.server 8080
# http://localhost:8080/?play=1
```

## Deploy

Static files — GitHub Pages works as-is.

## Editing scenarios

Add entries to `scenarios.js`:

```js
{
  channel: "Email",
  sender: "…",
  subject: "…",
  body: "…",
  link: "…",
  answer: "scam",      // or "legit"
  flags: ["red flag 1", "red flag 2"]
}
```

## Notes

- Brands, domains, numbers and people are fictional; scenarios are for training.
- The game never asks for credentials, payments or wallet connections.
- Share images are generated client-side on a canvas.

## License

MIT
