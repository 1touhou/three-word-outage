# Three-Word Outage

[![Bounty](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![Rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/1touhou/three-word-outage/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard)
[![Reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/1touhou/three-word-outage/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard)

A dependency-free Node 22 TypeScript program that writes one three-word production outage alert with a brief parenthetical reason to `entry.txt`. It validates the line's length, form, and word count before writing, then reads the file back to verify it.

## Run

```sh
OUTPUT_DIR=/tmp/three-word-outage-out node main.ts
```
