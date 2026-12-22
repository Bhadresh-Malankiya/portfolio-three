// The 3D system story on the home page. Camera poses and copy live together so
// a chapter's words always match what is on screen.
export type Vec3 = [number, number, number];
export type JourneyChapter = {
  id: string;
  product: string;
  title: string;
  body: string;
  why: string;
  link?: { href: string; label: string };
  /** Station ids that light up while this chapter is on screen. */
  lit: string[];
  camera: Vec3;
  target: Vec3;
};

export const journeyChapters: JourneyChapter[] = [
  {
    id: "arrive", product: "Quzo.ai", title: "Exam day. Everyone arrives in the same minute.",
    body: "Teachers write exams all day at a steady pace. Then an exam opens and every learner shows up together.",
    why: "Averages hide this. The system has to be designed for that one minute.",
    lit: ["door"], camera: [-30.5, 7.4, 13.5], target: [-15.4, .6, .4],
  },
  {
    id: "split", product: "Quzo.ai", title: "Give the spike its own room.",
    body: "Taking an exam runs as a separate app from writing one. Each has its own job and its own load.",
    why: "The exam app can scale on its own, and teachers never feel the rush next door.",
    lit: ["admin", "exam"], camera: [-16.5, 9.4, 16.5], target: [-4.6, .3, -.2],
  },
  {
    id: "cache", product: "Quzo.ai", title: "Read from memory. Write on a separate path.",
    body: "Both apps read exam definitions from one Redis cache. Answers go to their own PostgreSQL store.",
    why: "Thousands of learners starting together hit the cache, not the main database.",
    link: { href: "/projects/quzo-ai#quzo-architecture", label: "Explore the full architecture" },
    lit: ["cache", "answers"], camera: [-6.6, 9.2, 17], target: [2, .2, -.1],
  },
  {
    id: "ai", product: "AI in production", title: "AI drafts. A person decides.",
    body: "Every request picks up the right context, meets the model, then has to pass a schema check and a human review.",
    why: "Output that fails the check stops right there. Nothing leaves the system on the model’s word alone.",
    link: { href: "/projects/vocalxi", label: "See it in VocalXI" },
    lit: ["context", "model", "guard", "review"], camera: [8.4, 5.6, 15.6], target: [15.6, .8, 0],
  },
  {
    id: "live", product: "CompassRT", title: "A noisy market in. One calm update out.",
    body: "Hundreds of trades a second arrive on one shared socket. They are batched each second and only the newest price per symbol goes out.",
    why: "People need the current price, not every tick on the way to it.",
    link: { href: "/projects/compassrt", label: "Inside CompassRT" },
    lit: ["feed", "batch", "watchlist"], camera: [25.6, 7, 16], target: [33.9, .4, 0],
  },
  {
    id: "result", product: "ExtendedForms.io", title: "Built this way, it stays fast.",
    body: "Server rendering for the pages and a Redis layer that removed 70% of database reads, on a product with 400K+ users.",
    why: "That is the job as I see it: design for the real load, ship it, then keep it quick.",
    link: { href: "/projects/extendedforms-io", label: "Read the case study" },
    lit: ["door", "admin", "exam", "cache", "answers", "context", "model", "guard", "review", "feed", "batch", "watchlist"],
    camera: [-25, 15, 27], target: [9, -1, -1],
  },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Chapter shown at a scroll progress of 0 to 1. */
export function journeyChapterAt(progress: number, count = journeyChapters.length) {
  return clamp(Math.floor(clamp(progress) * count * .9999), 0, count - 1);
}

/** Scroll progress that rests in the middle of a chapter. */
export function journeyStop(index: number, count = journeyChapters.length) {
  return (index + .5) / count;
}

/**
 * Camera pose for a progress. It rests in the middle of each chapter and moves
 * across the boundary between two, so text is read against a steady picture.
 */
export function journeyPose(progress: number, out: { camera: Vec3; target: Vec3 }) {
  const count = journeyChapters.length;
  const position = clamp(progress) * count - .5;
  const from = clamp(Math.floor(position), 0, count - 1);
  const to = Math.min(count - 1, from + 1);
  const local = clamp(position - from);
  const t = smooth(clamp((local - .22) / .56));
  const a = journeyChapters[from];
  const b = journeyChapters[to];
  // A slow push during the rest keeps the picture alive without moving text.
  const drift = (local - .5) * .5;
  for (let i = 0; i < 3; i += 1) {
    out.camera[i] = a.camera[i] + (b.camera[i] - a.camera[i]) * t;
    out.target[i] = a.target[i] + (b.target[i] - a.target[i]) * t;
  }
  out.camera[0] += drift;
  return out;
}
