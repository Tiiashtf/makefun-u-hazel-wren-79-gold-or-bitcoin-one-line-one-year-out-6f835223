# Gold or Bitcoin: One Line, One Year Out

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the make.fun bounty **"Gold or Bitcoin: One Line, One Year Out"**
(`u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`).

## The task

One line of plain text: a year from today, will gold or Bitcoin be the better
store of value, and why? The most convincing reasoning wins, judged privately
in pairs by a house judge.

## The entry

`main.ts` writes a single 139-character line to `/output/entry.txt`:

> Gold: central banks keep buying while Bitcoin halved in a year on a quantum scare; it pays no yield, yet no headline reprices it overnight.

The pick is grounded in market context at build time (5 Dec 2026): gold spot
~$3,795/oz with central banks still buying, while Bitcoin (~$43,000) had
halved in a year amid a quantum-encryption scare. The line faces gold's own
main drawback head-on — it pays no yield — and still lands clearly.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
