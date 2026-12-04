# SplitFlap

**[Live demo](https://mertdemirbas.github.io/SplitFlap/)**

[![Tests](https://github.com/mertdemirbas/SplitFlap/actions/workflows/tests.yml/badge.svg)](https://github.com/mertdemirbas/SplitFlap/actions/workflows/tests.yml)

A dependency-free browser component inspired by mechanical split-flap displays. Only changed character cells animate, with staggered transitions and reduced-motion support. Includes a synthetic demo; no proprietary code or assets.

## Run
From the repository root run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://localhost:8000. Modern browser required (ES modules, Web Animations API).

## Use
Load splitflap.css, then import `{SplitFlap}` from `./splitflap.mjs`. Instantiate with a dedicated empty DOM element and optional width (1–120), stagger in milliseconds and duration in milliseconds. Call `setText('GATE OPEN')` when content changes. Turkish uppercase mapping is intentional; text uses Unicode code points, not full grapheme segmentation. Long strings are truncated. Rapid updates cancel pending transitions.

## Tests
Run `node --test splitflap.test.mjs` (Node 20+). Tests cover pure character normalization and diff logic. Browser animation and accessibility require manual validation. Early v0.1, not a pixel-accurate mechanical simulation.

## License
MIT. Contributions and reproducible bug reports welcome.

## Related projects

- [FIDS-Simulator](https://github.com/mertdemirbas/FIDS-Simulator) — Synthetic flight information display demo.

These are independent early-stage projects; the links do not imply implemented integrations.
