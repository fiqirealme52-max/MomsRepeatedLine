// Entry: one-liner — writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Uang jajan habis lagi? Baru kemarin Ibu kasih lima puluh ribu, ke mana larinya, Nak?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
