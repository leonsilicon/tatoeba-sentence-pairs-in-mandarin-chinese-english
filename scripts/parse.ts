import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(rootDir, "data");

const tsvFile = readdirSync(dataDir).find((file) => file.endsWith(".tsv"));
if (!tsvFile) {
  throw new Error(`No .tsv file found in ${dataDir}`);
}

const tsvPath = join(dataDir, tsvFile);
const raw = readFileSync(tsvPath, "utf8").replace(/^﻿/, "");

const rows = raw
  .split("\n")
  .map((line) => line.replace(/\r$/, ""))
  .filter((line) => line.length > 0)
  .map((line) => line.split("\t"));

const outputPath = join(rootDir, "sentences.json");
writeFileSync(outputPath, JSON.stringify(rows));

console.log(`Wrote ${rows.length} rows to ${outputPath}`);
