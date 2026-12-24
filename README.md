# shopify-inbox-ai-drafter

My first project in the **Zero** app, which gives you a practical use case and splits it into steps. This one is about Shopify:

> Show that merchants trust AI-drafted shopper replies before we launch.

This repo currently covers **step 1 of 7**: a small tool that drafts replies to shopper questions.

## What it does
Shoppers ask a store questions such as "does this balm have coconut oil in it?". The tool finds the matching product page and drafts a short reply using only what that page says. If the page doesn't have the answer, or its allergen field is blank, the reply says the merchant will check.

These are drafts only: nothing is sent to shoppers. So far it has been tried on three questions, and the replies are in the [first commit](https://github.com/lapoint13/shopify-inbox-ai-drafter/commit/258d0e08af4b2e655ea25b84e2086ddb6d778f2d).

## The full project
- [x] 1. Build a tool that writes shopper replies
- [ ] 2. Identify how many shopper replies are send-ready
- [ ] 3. Build the reply drafter pilot
- [ ] 4. Write the ship-or-stop memo
- [ ] 5. Submit the live merchant inbox page
- [ ] 6. Build a slide deck for the presentation
- [ ] 7. Present the ship-or-stop call

## How it's built
Next.js, the Vercel AI SDK and a free model through OpenRouter, built with Claude Code.

- Key prompt: [PROMPT.md](PROMPT.md)
- Rules sent to the model: [lib/draft.ts](lib/draft.ts)

## Run it
1. Put the two CSV files from the Zero project in `data/` (not included in this repo).
2. Add `OPENROUTER_API_KEY=...` to `.env`.
3. Run `npm install`, then `npm run dev`, and click "Draft replies".

This is a practice project and is not affiliated with Shopify.
