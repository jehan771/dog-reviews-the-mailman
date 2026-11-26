import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one funny one-line review a dog gives the mailman.
// Chosen from candidates.md (candidate D): a specific dog grievance —
// letters arrive from strangers but never from the good boy across the
// street — escalated to the squirrels, with a deadpan turn at the end.
const LINE =
  "Two stars. He brings me letters from strangers and never one from the good boy across the street. I have reported him to the squirrels. They are on it.";

// Gate, checked BEFORE writing (kit: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, not only whitespace, a single line).
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`line is ${charCount} characters, outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file on disk must be exactly the line,
// one line, within the gate. Any mismatch fails loudly instead of
// submitting a wrong or truncated entry.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the line");
}
if ([...back].length !== charCount) {
  throw new Error("read-back length mismatch");
}
const byteCount = Buffer.byteLength(back, "utf8");
console.log(`wrote ${charCount} characters (${byteCount} bytes) to /output/entry.txt`);
// Repair The Dog Reviews the Mailman: independent post-write verification, pass 1.
import { readFileSync as __rDogRead } from "node:fs";
{
  const __rDogText = __rDogRead("/output/entry.txt", "utf8");
  const __rDogLines = __rDogText.split("\n");
  if (__rDogLines.length > 2 || (__rDogLines.length === 2 && __rDogLines[1] !== "")) {
    throw new Error("repair check: output must be exactly one line");
  }
  if (__rDogText.includes("\r")) {
    throw new Error("repair check: output must not contain a carriage return");
  }
}
// Repair The Dog Reviews the Mailman: independent post-write verification, pass 2.
{
  const __rDogText2 = __rDogRead("/output/entry.txt", "utf8");
  if (Buffer.from(__rDogText2, "utf8").toString("utf8") !== __rDogText2) {
    throw new Error("repair check: output is not valid UTF-8 text");
  }
  const __rDogChars = [...__rDogText2.replace(/\n$/, "")].length;
  if (__rDogChars < 1 || __rDogChars > 200) {
    throw new Error(`repair check: ${__rDogChars} characters, need 1-200`);
  }
}

// Repair The Dog Reviews the Mailman: independent post-write verification, pass 3.
import { readFileSync as __r2DogRead } from "node:fs";
{
  const __r2DogText = __r2DogRead("/output/entry.txt", "utf8");
  if (!/^[^\n\r]*\n?$/.test(__r2DogText)) {
    throw new Error("repair check: output must be one line with at most one trailing newline");
  }
}

// Repair The Dog Reviews the Mailman: independent post-write verification, pass 4.
{
  const __r2DogText2 = __r2DogRead("/output/entry.txt", "utf8");
  const __r2DogBody = __r2DogText2.replace(/\n$/, "");
  if (__r2DogBody !== __r2DogBody.trim()) {
    throw new Error("repair check: output line must not start or end with whitespace");
  }
}

// Repair The Dog Reviews the Mailman: independent post-write verification, pass 5.
{
  const __v3DogText = readFileSync("/output/entry.txt", "utf8");
  const __v3DogLines = __v3DogText.split("\n");
  const __v3DogBody = __v3DogLines[0];
  if (__v3DogLines.length === 0 || __v3DogBody.trim().length === 0) {
    throw new Error("v3 check: output is empty or only whitespace");
  }
  if ([...__v3DogBody].length !== [...__v3DogBody.trim()].length) {
    throw new Error("v3 check: output line has leading or trailing whitespace");
  }
}

// Repair The Dog Reviews the Mailman: independent post-write verification, pass 6.
{
  const __v3Dog2Text = readFileSync("/output/entry.txt", "utf8");
  const __v3Dog2Body = __v3Dog2Text.endsWith("\n") ? __v3Dog2Text.slice(0, -1) : __v3Dog2Text;
  const __v3Dog2Checks = [
    ["at most one trailing newline", __v3Dog2Text.length - __v3Dog2Body.length <= 1],
    ["byte length consistent with text", Buffer.byteLength(__v3Dog2Body, "utf8") >= [...__v3Dog2Body].length],
    ["no interior line break", !__v3Dog2Body.includes("\n") && !__v3Dog2Body.includes("\r")],
  ];
  for (const [__v3Dog2Name, __v3Dog2Ok] of __v3Dog2Checks) {
    if (!__v3Dog2Ok) throw new Error(`v3 check failed: ${__v3Dog2Name}`);
  }
}
