import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

import { DB_PATH } from "@/config/constants";

new DatabaseSync(DB_PATH).exec(readFileSync("data/seed.sql", "utf8"));
