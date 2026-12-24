import { getQuestion, TEST_IDS } from "@/lib/data";
import { draftReply } from "@/lib/draft";

export async function POST(req: Request) {
  const { id } = await req.json().catch(() => ({}));
  if (!TEST_IDS.includes(id)) return Response.json({ error: "Unknown question id" }, { status: 400 });
  try {
    const q = await getQuestion(id);
    if (!q) return Response.json({ error: "Question not found" }, { status: 404 });
    return Response.json({ id, ...(await draftReply(q.question, q.page)) });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Draft failed" }, { status: 500 });
  }
}
