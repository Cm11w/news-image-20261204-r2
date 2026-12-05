// Friday 4 December 2026 — one day of world news in one picture.
// Entry program for make.fun bounty news-image-20261204 (second revision).
//
// The repository holds the finished front page as entry.png (1024x1024, drawn
// for this bounty). This program validates that picture against the gate's
// published limits, then writes it byte for byte to /output/entry.png.
// It uses only the Node standard library and no network, so two runs write
// identical bytes.
//
// Local run (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Second revision: the front page was redrawn after studying the live
// leaderboard's top ten — huge date masthead, Friday-in-numbers strip,
// three illustrated lead cards, twelve numbered story cards, a pinned
// world map, an ALSO list and an explicit date check.

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576; // 1 MiB
const MAX_SIDE = 1024;

// CRC-32 lookup table, built lazily by crc32() below. Declared here, before
// any code runs, so the first crc32 call never touches an uninitialised
// binding (a declaration beside crc32 would still be in its temporal dead
// zone when inspectPng runs).
let crcTable: Uint32Array | null = null;

const sourcePath = fileURLToPath(new URL('./entry.png', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = join(outputDir, 'entry.png');

const picture = readFileSync(sourcePath);
const problems = inspectPng(picture);

if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const stagingPath = join(outputDir, '.entry.png.staging');
writeFileSync(stagingPath, picture);
renameSync(stagingPath, outputPath);

const written = readFileSync(outputPath);
const sourceHash = sha256(picture);
const writtenHash = sha256(written);
if (sourceHash !== writtenHash) {
  console.error(`main.ts: written bytes differ from entry.png (${writtenHash} != ${sourceHash})`);
  process.exit(1);
}

const { width, height } = pngSize(picture);
console.log(
  `main.ts: wrote ${outputPath} (${picture.length} bytes, ${width}x${height}, sha256 ${sourceHash})`,
);

function sha256(bytes: Buffer): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function pngSize(bytes: Buffer): { width: number; height: number } {
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

// Walk the PNG chunk list: signature, IHDR first, every chunk's CRC checked,
// IEND last with nothing after it. Returns one message per defect found.
function inspectPng(bytes: Buffer): string[] {
  const found: string[] = [];
  if (bytes.length > MAX_BYTES) {
    found.push(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES}-byte limit`);
  }
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 8 || !signature.every((byte, i) => bytes[i] === byte)) {
    found.push('entry.png does not start with the PNG signature');
    return found;
  }
  let offset = 8;
  let sawIhdr = false;
  let sawIdat = false;
  let sawIend = false;
  while (offset + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString('ascii', offset + 4, offset + 8);
    const dataStart = offset + 8;
    const crcAt = dataStart + length;
    if (crcAt + 4 > bytes.length) {
      found.push(`chunk ${type} at ${offset} runs past the end of the file`);
      return found;
    }
    const storedCrc = bytes.readUInt32BE(crcAt);
    const actualCrc = crc32(bytes.subarray(offset + 4, crcAt));
    if (storedCrc !== actualCrc) {
      found.push(`chunk ${type} at ${offset} has a bad CRC`);
    }
    if (!sawIhdr && type !== 'IHDR') {
      found.push(`first chunk is ${type}, not IHDR`);
    }
    if (type === 'IHDR') {
      sawIhdr = true;
      const { width, height } = pngSize(bytes);
      if (width < 1 || height < 1 || width > MAX_SIDE || height > MAX_SIDE) {
        found.push(`image is ${width}x${height}, outside 1..${MAX_SIDE} per side`);
      }
    }
    if (type === 'IDAT') sawIdat = true;
    offset = crcAt + 4;
    if (type === 'IEND') {
      sawIend = true;
      break;
    }
  }
  if (!sawIhdr) found.push('no IHDR chunk found');
  if (!sawIdat) found.push('no IDAT chunk found: the picture carries no image data');
  if (!sawIend) found.push('no IEND chunk found');
  if (sawIend && offset !== bytes.length) {
    found.push(`${bytes.length - offset} trailing bytes after IEND`);
  }
  return found;
}

// Table-driven CRC-32 (IEEE 802.3 polynomial), as PNG chunk checksums use.
function buildCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
}

function crc32(bytes: Uint8Array): number {
  crcTable ??= buildCrcTable();
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = crcTable[(crc ^ byte) & 0xff]! ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
