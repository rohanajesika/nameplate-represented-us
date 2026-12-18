// The Nameplate Excuse
// One sentence an employee could actually say to a boss after
// forgetting an important meeting. The joke is a small office
// scene: the nameplate on the meeting table arrived on time,
// and its owner quietly treated that as attendance for two.

import { mkdirSync, writeFileSync } from "node:fs";

// Three beats, in speaking order: the apology a boss expects,
// the punctual object on the table, and the shared alibi.
const apology = "Sorry,";
const punctualObject = "my nameplate showed up on time,";
// Revision after mock-judging: claiming an agreement with the
// nameplate beats merely thinking it covered for me, because
// the fake negotiation is the part a boss would laugh at.
const sharedAlibi = "and I assumed we'd agreed it was representing both of us.";

const excuse = `${apology} ${punctualObject} ${sharedAlibi}`;

// Brief gate: one English sentence, at most 20 words, and the
// sealed scorer wants 1 to 150 UTF-8 characters in entry.txt.
function checkExcuse(text: string): void {
  const words = text.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`excuse runs ${words} words, over the 20-word cap`);
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 150) {
    throw new Error(`excuse is ${chars} characters, outside 1..150`);
  }
  const sentenceEnds = text.match(/[.!?]/g) ?? [];
  if (sentenceEnds.length !== 1 || !text.endsWith(".")) {
    throw new Error("excuse must be exactly one sentence");
  }
  if (text.includes("\n")) {
    throw new Error("excuse must stay on a single line");
  }
}

checkExcuse(excuse);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
