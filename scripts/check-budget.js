// Fails when a built file outgrows its budget. Lighthouse measures a phone,
// which never downloads the computer model, so the files are checked directly.
// Run after `npm run build`.
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const KB = 1024;
const MB = 1024 * KB;

// Sizes are uncompressed bytes in dist/.
const BUDGETS = [
  { label: "3D models", files: /\.(glb|gltf|bin)$/, each: 1.5 * MB, total: 2 * MB },
  { label: "Images", files: /\.(avif|gif|jpe?g|png|svg|webp)$/, each: 300 * KB, total: 800 * KB },
  { label: "JavaScript", files: /\.js$/, each: 850 * KB, total: 1.6 * MB },
  { label: "CSS", files: /\.css$/, each: 60 * KB, total: 60 * KB },
  { label: "Fonts", files: /\.woff2?$/, each: 60 * KB, total: 400 * KB },
  { label: "Documents", files: /\.pdf$/, each: 1 * MB, total: 2 * MB },
];

const DIST = "dist";
const size = (bytes) => `${(bytes / KB).toFixed(0)} KB`;

const files = readdirSync(DIST, { recursive: true })
  .map((name) => ({ name, stats: statSync(join(DIST, name)) }))
  .filter(({ stats }) => stats.isFile())
  .map(({ name, stats }) => ({ name, bytes: stats.size }));

const problems = [];

for (const budget of BUDGETS) {
  const matched = files.filter((file) => budget.files.test(file.name));
  const total = matched.reduce((sum, file) => sum + file.bytes, 0);
  console.log(`${budget.label.padEnd(12)} ${size(total).padStart(8)} of ${size(budget.total)}`);

  for (const file of matched.filter((f) => f.bytes > budget.each)) {
    problems.push(`${file.name} is ${size(file.bytes)}; the limit per file is ${size(budget.each)}.`);
  }
  if (total > budget.total) {
    problems.push(`${budget.label} total ${size(total)}; the limit is ${size(budget.total)}.`);
  }
}

if (problems.length > 0) {
  console.error(`\nOver budget:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log("\nAll files are within budget.");
