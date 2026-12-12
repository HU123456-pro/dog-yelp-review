// Craft note: a real Yelp shape — stars up front, complaints in the
// middle, verdict at the end. The details are one household only: late
// dinner, "five more minutes" walks, a man who argues with the vacuum.
// The last bite of toast is why the review is four stars, not two —
// the dog is annoyed, not unloved, and that warmth is the joke's floor.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★★★☆: dinner's late, walks get 'five more minutes'd, he argues with the vacuum — but my spot by his feet is warm and he always saves me the last bite of toast. Would live here again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
