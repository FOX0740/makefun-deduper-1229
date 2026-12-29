import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const data = readFileSync(inputDir + "/" + name);

// Walk the lines from the end, keeping the first copy met of each distinct
// line (its last occurrence). Kept lines are compacted in place at the end
// of the buffer, so the answer is one subarray and nothing is allocated
// per line. Distinctness is decided by an open-addressing table keyed by a
// hash of all the line's bytes; a hash match is always confirmed by
// comparing every byte, so collisions cost time, never correctness.

let capacity = 1024;
while (capacity < data.length / 8 && capacity < 4194304) capacity <<= 1;
let starts = new Int32Array(capacity).fill(-1);
let lengths = new Int32Array(capacity);
let hashes = new Uint32Array(capacity);
let used = 0;

function grow() {
  const oldStarts = starts, oldLengths = lengths, oldHashes = hashes;
  capacity <<= 1;
  starts = new Int32Array(capacity).fill(-1);
  lengths = new Int32Array(capacity);
  hashes = new Uint32Array(capacity);
  const mask = capacity - 1;
  for (let i = 0; i < oldStarts.length; i++) {
    if (oldStarts[i] < 0) continue;
    let slot = oldHashes[i] & mask;
    while (starts[slot] >= 0) slot = (slot + 1) & mask;
    starts[slot] = oldStarts[i];
    lengths[slot] = oldLengths[i];
    hashes[slot] = oldHashes[i];
  }
}

let cursor = data.length; // kept lines live in data[cursor..]
let end = data.length; // current line is data[start..end-1], LF at end-1

while (end > 0) {
  const start = end > 1 ? data.lastIndexOf(10, end - 2) + 1 : 0;
  const length = end - 1 - start;

  let hash = (length ^ 0x9e3779b9) >>> 0;
  let i = start;
  const stop = start + length;
  for (; i + 4 <= stop; i += 4) {
    const word = data[i] | (data[i + 1] << 8) | (data[i + 2] << 16) | (data[i + 3] << 24);
    hash = Math.imul(hash ^ word, 2654435761) >>> 0;
  }
  for (; i < stop; i++) hash = Math.imul(hash ^ data[i], 16777619) >>> 0;
  hash = (hash ^ (hash >>> 15)) >>> 0;

  if (used * 10 > capacity * 7) grow();
  const mask = capacity - 1;
  let slot = hash & mask;
  let duplicate = false;
  while (starts[slot] >= 0) {
    if (hashes[slot] === hash && lengths[slot] === length) {
      const other = starts[slot];
      let same = true;
      if (length > 32) {
        same = data.compare(data, other, other + length, start, start + length) === 0;
      } else {
        for (let j = 0; j < length; j++) {
          if (data[start + j] !== data[other + j]) { same = false; break; }
        }
      }
      if (same) { duplicate = true; break; }
    }
    slot = (slot + 1) & mask;
  }

  if (!duplicate) {
    cursor -= length + 1;
    if (cursor !== start) data.copyWithin(cursor, start, end);
    starts[slot] = cursor;
    lengths[slot] = length;
    hashes[slot] = hash;
    used++;
  }
  end = start;
}

writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), data.subarray(cursor));
