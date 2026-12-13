/** Converts the Banking77 parquet files to JSONL: one {split, text, intent} per line. Run once. */
import { asyncBufferFromFile, parquetReadObjects } from "hyparquet";

const dir = process.argv[2] ?? "data/source/banking77";
const info = await Bun.file(`${dir}/info.json`).json();
const names: string[] = info.dataset_info.default.features.label.names;
const lines: string[] = [];
for (const split of ["train", "test"]) {
  const rows = await parquetReadObjects({ file: await asyncBufferFromFile(`${dir}/${split}.parquet`) });
  for (const r of rows) lines.push(JSON.stringify({ split, text: String(r.text).trim(), intent: names[Number(r.label)] }));
}
await Bun.write(`${dir}/banking77.jsonl`, lines.join("\n") + "\n");
console.log(`${lines.length} rows, ${names.length} intents`);
