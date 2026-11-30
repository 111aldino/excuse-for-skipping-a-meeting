import { mkdirSync, writeFileSync } from "node:fs";

const line = "My alarm quit — said it's tired of being ignored too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");
