import { getQuestion, TEST_IDS } from "@/lib/data";
import Drafter from "./drafter";

export const dynamic = "force-dynamic";

export default async function Page() {
  const items = await Promise.all(TEST_IDS.map(getQuestion));
  return (
    <main>
      <h1>Reply drafter</h1>
      <p>Drafts only. Nothing is sent to shoppers.</p>
      <Drafter items={items.flatMap((q) => (q ? [{ id: q.id, question: q.question, product: q.page?.title ?? "No matching page" }] : []))} />
    </main>
  );
}
