import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's 3 a.m., the build is red, and the flaky test I deleted just failed again — I respect that.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
