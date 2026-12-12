// A one-star review, served from the noodle's side of the bowl.
// The cup has seen the same 2 a.m. desk four nights running, and it
// has opinions about who here is actually "instant".

const reviewFromTheCup =
  "★☆☆☆☆ Would not be boiled again: 2:31 a.m., fourth night straight, eaten over a laptop with 47 tabs and one assignment due at nine—he calls me instant, his degree isn't.";

// The bounty gate wants a single UTF-8 line between 1 and 199
// characters, so measure the review before letting it leave the kitchen.
function guardTheGate(line: string): string {
  const width = [...line].length;
  if (width < 1 || width > 199) {
    throw new Error(`entry length ${width} sits outside the 1-199 gate`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
  return line;
}

const servedReview = guardTheGate(reviewFromTheCup);

// Print it for anyone running this locally, then drop the same line
// into the harness output slot when that folder is around. Outside
// the sandbox there is no /output, and that is fine — swallow it.
console.log(servedReview);

try {
  const fs = await import("node:fs");
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", servedReview, "utf8");
} catch {
  // No writable /output here; stdout above already carried the entry.
}
