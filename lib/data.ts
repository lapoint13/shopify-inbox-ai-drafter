import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { parse } from "csv-parse/sync";

export type Row = Record<string, string>;
export const TEST_IDS = ["Q-029", "Q-013", "Q-083"];

async function load(name: string): Promise<Row[]> {
  const dir = path.join(process.cwd(), "data");
  const file = (await readdir(dir)).find((f) => f.includes(name) && f.endsWith(".csv"));
  if (!file) throw new Error(`Missing CSV in data/: ${name}`);
  return parse(await readFile(path.join(dir, file)), { columns: true, bom: true, skip_empty_lines: true });
}

// Only the question text leaves this function: shopper name masked, no answer notes.
export async function getQuestion(id: string) {
  const [pages, questions] = await Promise.all([load("Product Pages"), load("Shopper Questions")]);
  const q = questions.find((r) => r.question_id === id);
  if (!q) return null;
  const name = q.shopper_first_name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const question = name ? q.question_text.replace(new RegExp(`\\b${name}\\b`, "gi"), "[name]") : q.question_text;
  return { id, question, page: pages.find((p) => p.product_id === q.product_id) ?? null };
}
