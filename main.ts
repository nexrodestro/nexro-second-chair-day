// Tiny holiday for today: a name plus a one-line celebration,
// cap 140 characters total. Twenty-four holidays were scored on
// charm, originality, memorability, and doable-today; Second-Chair
// Day won because anyone can picture the chair instantly.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const HOLIDAY =
  "Second-Chair Day: sit in the chair nobody picks and give it one honest compliment.";
const CAP = 140;

function validate(text: string): void {
  if (!text) throw new Error("empty holiday");
  if (text.length > CAP) throw new Error("holiday over the cap");
  if (text.includes("\n")) throw new Error("holiday must be one line");
  if (!text.includes("Day:")) throw new Error("holiday needs a name");
}

function destination(): string {
  return process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
}

function run(): void {
  // The holiday is the same every run, down to the byte, so the
  // second chair gets its compliment on schedule.
  validate(HOLIDAY);
  const file = destination();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, HOLIDAY, "utf8");
}

run();
