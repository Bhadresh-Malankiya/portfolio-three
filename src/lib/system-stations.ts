import type { Vec3 } from "@/lib/system-journey";

// Shared by the 3D scene and its HTML labels, so three.js stays out of the page bundle.
export type Station = { id: string; label: string; note?: string; at: Vec3; size: Vec3; shape: "box" | "store" | "gate" | "door" | "ring" | "core" | "disc"; lift?: number };
export const stationLabels: Station[] = [
  { id: "door", label: "Learners and educators", at: [-12.5, 0, 0], size: [.35, 3.4, 5], shape: "gate" },
  { id: "admin", label: "Forms and admin app", note: "Writing, sharing, reports", at: [-5, 0, -3.4], size: [3.2, 1.3, 2.6], shape: "box" },
  { id: "exam", label: "Exam delivery app", note: "Scales on its own", at: [-5, 0, 3], size: [3.8, 2.2, 3], shape: "box" },
  { id: "cache", label: "Redis cache", note: "Shared exam reads", at: [1.2, 1.15, -.4], size: [1.15, .3, 1.15], shape: "ring", lift: 1.5 },
  { id: "answers", label: "Answers store", note: "PostgreSQL, write path", at: [4.2, 0, 3.6], size: [1.15, 1.7, 1.15], shape: "store" },
  { id: "forms", label: "Forms data", note: "PostgreSQL + pgvector", at: [3.4, 0, -4.4], size: [1, 1.3, 1], shape: "store" },
  { id: "context", label: "Context", note: "The owner’s content", at: [11, 0, 0], size: [.22, 2.7, 2.7], shape: "gate" },
  { id: "model", label: "Model", note: "OpenAI, Claude or Gemini", at: [14, 1.35, 0], size: [.95, .95, .95], shape: "core", lift: 1.35 },
  { id: "guard", label: "Schema check", note: "Bad output stops here", at: [17, 0, 0], size: [.22, 2.7, 2.7], shape: "gate" },
  { id: "review", label: "Human review", note: "A person approves", at: [20, 0, 0], size: [.22, 2.7, 2.7], shape: "gate" },
  { id: "feed", label: "Market feed", note: "One shared socket", at: [28.4, 1.35, 0], size: [.7, .7, .7], shape: "door", lift: 1.2 },
  { id: "batch", label: "1 second batch", note: "Newest price wins", at: [32.4, 1.35, 0], size: [1.35, .14, 1.35], shape: "disc", lift: 1.75 },
  { id: "watchlist", label: "Live watchlist", note: "One update per symbol", at: [38, 0, 0], size: [3.4, .2, 4.2], shape: "box", lift: 1.4 },
];
