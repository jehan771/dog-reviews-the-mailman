# The Dog Reviews the Mailman

[![Competition](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![Rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/jehan771/dog-reviews-the-mailman/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![Reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/jehan771/dog-reviews-the-mailman/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

One funny one-line review that a dog gives the mailman, for the
[make.fun competition "The Dog Reviews the Mailman"](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85).

## Entry

> Two stars. He brings me letters from strangers and never one from the good boy across the street. I have reported him to the squirrels. They are on it.

151 characters — inside the kit gate of 1–200 characters.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`. Before writing it
asserts the kit gate (1–200 characters, not only whitespace, a single line),
then reads the file back and verifies it byte-for-byte, failing loudly on any
mismatch. The program is fully deterministic: the same line every run.

Run it with:

```sh
node main.ts
```
