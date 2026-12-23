import { facts, layers, skills, type LayerId } from "@/data/model";

const STOP = new Set("a an and are as at be been but by can could do does for from had has have how i if in into is it its just me my of on or our so than that the their them then there they this to us was we were what when which who why will with would you your please want need needs like get got make any some very too about thing things help app apps application software system platform good build building built".split(" "));
const ALIKE: Record<string, string> = { sluggish: "slow", complain: "support", complaining: "support", complaints: "support", trust: "trust", crashes: "crash", crashed: "crash", hang: "slow", hangs: "slow", bot: "chatbot", payroll: "accounting", invoice: "accounting", invoices: "accounting", books: "accounting", smart: "ai", llms: "llm", gpt: "openai", chatgpt: "chatgpt", exam: "question", exams: "question", quiz: "question", quizzes: "question", manager: "manage", boss: "manage", colour: "design", pretty: "design", ugly: "design", site: "website", websites: "website", stocks: "stock", deadline: "release", late: "release", crowd: "traffic", busy: "traffic", expensive: "cost", ctc: "salary", freeze: "slow", freezes: "slow", weaknesses: "weakness", human: "human" };

const stem = (word: string) => word.length > 4 ? word.replace(/(ingly|ings|ing|edly|ed|ies|es|s|ly|er)$/, "") : word.length > 3 ? word.replace(/s$/, "") : word;
const words = (text: string) => text.toLowerCase().match(/[a-z0-9+#.]*[a-z0-9+#]/g) ?? [];
const known = (word: string) => stem(ALIKE[word] ?? word);

const index = facts.map(fact => {
  const count = new Map<string, number>();
  for (const w of words(fact.keys)) count.set(known(w), 3);
  for (const w of words(fact.say)) if (!STOP.has(w)) { const s = known(w); count.set(s, (count.get(s) ?? 0) + 1); }
  return { fact, count };
});
const rarity = new Map<string, number>();
for (const { count } of index) for (const key of count.keys()) rarity.set(key, (rarity.get(key) ?? 0) + 1);
const weight = (key: string) => rarity.has(key) ? Math.log(1 + facts.length / rarity.get(key)!) : 0;

export type Weights = Record<LayerId, number>;
export type Answer =
  | { kind: "answer"; tokens: { text: string; weight: number }[]; lines: typeof facts; weights: Weights }
  | { kind: "unknown"; tokens: { text: string; weight: number }[]; weights: Weights }
  | { kind: "job"; have: typeof skills; missing: typeof skills; years: number; weights: Weights };

const share = (raw: Partial<Weights>): Weights => {
  const sum = Object.values(raw).reduce((a, b) => a + b, 0) || 1;
  return Object.fromEntries(layers.map(l => [l.id, Math.round(((raw[l.id] ?? 0) / sum) * 100)])) as Weights;
};

/** A question is matched word by word against the facts. A long text is read as a job post. No network, no guessing. */
export function ask(text: string): Answer {
  const list = words(text);
  const scored = index.map(({ fact, count }) => {
    let score = 0;
    for (const key of new Set(list.filter(w => !STOP.has(w)).map(known))) score += Math.min(4, count.get(key) ?? 0) * weight(key);
    return { fact, score };
  }).sort((a, b) => b.score - a.score);
  const raw: Partial<Weights> = {};
  for (const { fact, score } of scored) raw[fact.layer] = (raw[fact.layer] ?? 0) + score ** 1.5;
  const weights = share(raw);

  const named = skills.filter(skill => skill.match.test(text));
  if (list.length > 34 && named.length >= 3) {
    const years = Math.max(0, ...[...text.matchAll(/(\d{1,2})\s*\+?\s*(?:(?:-|to|–)\s*\d{1,2}\s*\+?\s*)?years?/gi)].map(m => Number(m[1])).filter(n => n < 26));
    return { kind: "job", have: named.filter(s => s.href), missing: named.filter(s => !s.href), years, weights };
  }
  const peak = Math.max(...list.map(w => STOP.has(w) ? 0 : weight(known(w))), 1);
  const tokens = text.trim().split(/\s+/).slice(0, 40).map(piece => { const w = words(piece)[0]; return { text: piece, weight: !w || STOP.has(w) ? 0 : weight(known(w)) / peak }; });
  const best = scored[0].score;
  if (best < 4.5) return { kind: "unknown", tokens, weights: share({}) };
  return { kind: "answer", tokens, lines: scored.filter(s => s.score > best * 0.55).slice(0, 2).map(s => s.fact), weights };
}
