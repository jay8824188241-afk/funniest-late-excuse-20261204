import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — my Roomba formed a union, barricaded the hallway, and negotiated better dust rights before letting me leave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
