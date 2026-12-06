# Tomorrow's Radio

[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/saya62543-pixel/pitch-jam-01/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/saya62543-pixel/pitch-jam-01/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

A four-line game pitch for the make.fun bounty
[The Hundred-Play Pitch Jam](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd):
you host the only radio show that picks up tomorrow's news today, and every
broadcast you air — or bury — rewrites the town before it happens.

## The pitch

1. **Tomorrow's Radio**
2. You host the only radio show that picks up tomorrow's news today, and every broadcast you air — or bury — rewrites the town before it happens.
3. Tune the dial until tomorrow's first broadcast crackles in, listen to the headline, then slam AIR or BURY before the song ends and watch the street outside change.
4. Every run deals a new deck of broadcasts — a lottery win, a fire, a stranger's arrival — and each air-or-bury choice branches the town's fate, so you come back to save the day you ruined, or ruin the one you saved.

## How it works

- `main.ts` — the entrypoint (Node 22, standard library only): it writes the
  four-line pitch to `/output/entry.txt`, deterministically, so two runs
  produce byte-identical output.

Run it locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
