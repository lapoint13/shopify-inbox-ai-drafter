# shopify-inbox-ai-drafter

Drafts short replies to Shopify Inbox questions using only the matching product page. Built with Next.js, the Vercel AI SDK and OpenRouter. Drafts only: nothing is sent.

- Key prompt: [PROMPT.md](PROMPT.md)
- Rules sent to the model: [lib/draft.ts](lib/draft.ts)

## Run it
1. Put the two CSV files in `data/` (not included in this repo).
2. Add `OPENROUTER_API_KEY=...` to `.env`.
3. `npm install`, then `npm run dev`, and click "Draft replies".
