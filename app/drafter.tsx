"use client";
import { useState } from "react";

type Item = { id: string; question: string; product: string };
type Draft = { reply?: string; merchantToCheck?: boolean; error?: string };

export default function Drafter({ items }: { items: Item[] }) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    await Promise.all(
      items.map(async ({ id }) => {
        const d: Draft = await fetch("/api/draft", { method: "POST", body: JSON.stringify({ id }) })
          .then((r) => r.json())
          .catch(() => ({ error: "Request failed" }));
        setDrafts((all) => ({ ...all, [id]: d }));
      }),
    );
    setBusy(false);
  }

  return (
    <>
      <button onClick={run} disabled={busy}>{busy ? "Drafting..." : "Draft replies"}</button>
      {items.map((i) => {
        const d = drafts[i.id];
        return (
          <section key={i.id} style={{ borderTop: "1px solid #ccc", marginTop: 24 }}>
            <h2 style={{ fontSize: 18 }}>{i.id}: {i.product}</h2>
            <p><strong>Shopper:</strong> {i.question}</p>
            {d?.reply && <p><strong>Draft:</strong> {d.reply}</p>}
            {d?.merchantToCheck && <p><strong>⚠ Merchant to check</strong></p>}
            {d?.error && <p role="alert">Error: {d.error}</p>}
          </section>
        );
      })}
    </>
  );
}
