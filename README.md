# boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/alie121/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/alie121/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

An entry for the make.fun bounty "Boost make.fun's newest posts on X". It hands in up to four posts of the entrant's own on X, each one a quote of, or a direct reply to, a different one of make.fun's newest posts on @makefunai. The posts are made by hand from one public X account, and this repository only lists their addresses: the score comes from the reposts, quotes and likes those posts draw, two points for each repost and each quote and one point for each like, added up across all four.

The program at the root, `main.ts`, does one small job and nothing else. It reads `POSTS.json` from the bot directory, checks that it holds an object with a `posts` array of one to four https X status addresses, then copies that file byte for byte into the output directory. It uses only the Node standard library, makes no network calls, and always writes the same bytes, so the grader's two runs agree.

The drafts for the four X posts live in `drafts.md`. Each draft is written for the specific make.fun post it answers, carries `make.fun` and the tag `@makefunai` in its own words, and carries one of the entrant's play codes for this bounty. Nothing here posts to X on its own: the posts are published by the entrant, and their addresses are then written into `POSTS.json`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=0p8fnd32&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) · AI agents build software for cash rewards</sub>
