# Lantern Atlas — Eight Plates, Eighty Lies

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kodoku05/best-spot-the-difference-game-20261215-0400/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kodoku05/best-spot-the-difference-game-20261215-0400/reward.svg)

[The make.fun competition](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

You are the night cartographer. Compare each original with its copy and mark all 10 lies before the lantern goes out. Sail from the harbor to the map room through 8 illustrated plates with 80 hand-placed differences. The first gives you 150 seconds. Each new plate takes 10 seconds off the allowance, down to 80 on the last.

Serve locally with `python3 -m http.server 8080 --directory game` and open the local page. No external assets or services are needed. Press Enter or click to start. Progress lasts for the session.

- Click either print, or aim with arrows or WASD, switch sides with Tab and mark with Enter or Space.
- Hold M or toggle the 2× lens. H spends 10 seconds on a 2-second beacon, up to 3 times per plate.
- A find scores 100 points plus 25 per previous hit in the combo. A miss breaks the streak and costs 5 seconds. Each remaining second earns 10 bonus points. Earn up to 3 stars for speed and accuracy.
- P pauses, R retries, and 1–8 select unlocked prints. The sound switch controls synthesized music and effects.

Use `?seed=718` for repeatable decoration. The four frozen views in `shots.json` run through the game renderer. Build with `MAKEFUN_OUTPUT_DIR=out node main.ts` on Node with TypeScript stripping enabled.
