import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "@/data/site";

/**
 * True when the CV PDF exists in /public. Checked at build time, so adding
 * the file and redeploying enables every "Download CV" button — no code change.
 */
export function hasCv(): boolean {
  return existsSync(path.join(process.cwd(), "public", site.cvPath));
}
