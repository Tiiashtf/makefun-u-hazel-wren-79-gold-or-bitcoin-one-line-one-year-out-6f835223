// Gold or Bitcoin: One Line, One Year Out
// (make.fun competition u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
//
// The task: one line of plain text answering — a year from today, will gold
// or Bitcoin be the better store of value, and why?
//
// The pick below is grounded in fresh market context at build time
// (5 Dec 2026): gold spot ~$3,795/oz, down ~11% year on year with central
// banks still buying and UBS forecasting $4,250 by end-2026 and $5,000 by
// late 2027; Bitcoin ~$43,000, down ~50% year to date and ~41% in a month,
// after a sharp sell-off driven in part by a quantum-encryption scare
// (Standard Chartered cut its year-end target to $60,000 from $100,000,
// citing risks to roughly 2 million self-custodied coins).
//
// The line names gold, gives the concrete reason (central-bank demand
// against Bitcoin's headline-driven repricing), and faces gold's own main
// drawback head-on: it pays no yield. It is 139 characters, inside the
// gate's 1-140 character limit, and is written with no trailing newline so
// the file holds exactly the line and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Gold: central banks keep buying while Bitcoin halved in a year on a quantum scare; it pays no yield, yet no headline reprices it overnight.";

// Never delete the output directory itself; only ensure it exists and
// write the file inside it (the grader may run with a root-owned output
// directory inside a sticky parent).
//
// Enforce the gate here, before writing, so a future edit that breaks it
// fails loudly instead of submitting an invalid entry: 1-140 characters,
// not only white space.
const length = [...LINE].length;
if (length < 1 || length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${length}`);
}

// Write the line exactly, with no trailing newline, so the file holds
// the line and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
