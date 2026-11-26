#!/usr/bin/env node
/** The Dog Reviews the Mailman — @syukuran entry.
 *
 * Writes one funny one-line review a dog gives the mailman to
 * /output/entry.txt (or $ENTRY_OUTPUT).
 *
 * Deterministic: no input, no randomness, no network, no clock.
 * Every run writes the exact same bytes.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  // Beat 1: the bribe (treats). Beat 2: the guilt (can't bark).
  // Beat 3, the turn: the mailman wins by being nice, and the dog's
  // whole job — barking at him — is ruined.
  "Two stars. He started bringing treats, so now I can't bark at him without feeling guilty. He ruined my whole job by being nice.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  // Gate from the competition rules: /output/entry.txt must be UTF-8
  // text of 1 to 200 characters, not only white space.
  if (REVIEW.length < 1 || REVIEW.length > 200) {
    throw new Error(`review must be 1-200 characters, got ${REVIEW.length}`);
  }
  if (!REVIEW.trim()) {
    throw new Error("review must not be only white space");
  }
  const encoded = new TextEncoder().encode(REVIEW);
  const dir = dirname(OUTPUT_PATH);
  if (dir) mkdirSync(dir, { recursive: true });
  writeFileSync(OUTPUT_PATH, encoded);
}

main();
