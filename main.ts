// Taste of Home: One Line, One Trick — 200 chars max, a named dish and
// the one trick that makes it taste like home.
//
// Judge criteria, in order: (1) names the dish and the one trick;
// (2) mouth-watering on the page — butter, crust, steam, sizzle, smell;
// (3) lands a smile, a wry turn that grows out of the cooking;
// (4) the trick is one concrete, doable move, not "cook with love";
// (5) sounds like a person at their own table, not a slogan.
//
// Candidates drafted:
//  A. "Mum's chicken soup: simmer the carcass with a whole onion she
//     refuses to chop, then squeeze lemon at the table — it tastes
//     like being forgiven."
//  B. "Grandma's beef rendang: toast the grated coconut until it
//     smells like caramel, then cook it dark and dry until the oil
//     sizzles at the edges — patience is the spice she never wrote
//     down."
//  C. "Dad's fried rice: yesterday's rice, a screaming-hot wok, and
//     the egg fried separately so it stays in golden ribbons."
// B wins: caramel smell and sizzling oil are pure appetite, toasting
// the coconut (kerisik) is the real, doable rendang trick, and the
// unwritten spice is the family turn.

import { mkdirSync, writeFileSync } from "node:fs";

// Fix after test run: 209 chars was over the 200 cap; trimmed here.
// Fixer revision: "grated" names the actual kerisik move a cook can
// copy (specific, doable trick), and "cook it down" is the real
// rendang verb — both make the line sound lived-in, not written.
const OPENING = "Grandma's beef rendang: toast the grated coconut till it smells like caramel, then cook it down dark and dry";
// Revision: "dark, dry and glossy" adds the look of finished rendang
// to the sizzle, so the line is seen as well as heard and smelled.
const TURN = " till it's glossy, oil sizzling at the edges — patience is the spice she never wrote down.";
const LINE = OPENING + TURN;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`taste-of-home line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
