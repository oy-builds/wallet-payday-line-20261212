import { mkdirSync, writeFileSync } from "node:fs";

// The wallet speaks for itself: one day of swagger, then the debits land.
const line =
  "Yesterday you strutted me like a landlord; today rent took $850, Spotify renewed for the third forgotten month, your cousin got a $50 wedding envelope, and I'm guarding $6.40 and a bus token.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
