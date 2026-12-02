import { mkdirSync, writeFileSync } from "node:fs";

const bossName: string = "MOTHER OF ENDINGS";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bossName, "utf8");
