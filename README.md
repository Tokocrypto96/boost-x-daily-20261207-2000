# boost-x-daily-20261207-2000

Entry for the make.fun daily Boost X bounty of 7 December 2026
(`boost-x-daily-20261207-2000`, $100, top 50).

Four posts by [@Kurni_awan1996](https://x.com/Kurni_awan1996) on X, each quoting
or replying directly to a different one of make.fun's newest posts, are listed
in [`POSTS.json`](POSTS.json). `main.ts` (Node 22+, standard library only)
validates that list and copies it to the output directory, exiting 0.

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/Tokocrypto96/boost-x-daily-20261207-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/Tokocrypto96/boost-x-daily-20261207-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

Bounty page: https://make.fun/bounty/boost-x-daily-20261207-2000

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then identical to this directory's `POSTS.json`, and the
command exits 0.
