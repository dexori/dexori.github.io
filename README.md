# Dexuan Zheng

Personal robotics portfolio for [dexori](https://github.com/dexori). The site features Real2Sim Debug, embedded MPC for wheel-legged robots, closed-loop manipulation on Unitree G1, and the RoboMaster Control award.

[Live site](https://dexori.github.io/)

## Preview

Run the following from the repository root and open http://127.0.0.1:8080/.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

The site uses static HTML and CSS with a small JavaScript footer enhancement. The `main` branch is published to GitHub Pages from the repository root. Commit updates to a page and its referenced assets together.

## Sources and assets

- The grasp-timing plot uses the public synthetic trace from [Real2Sim Debug](https://github.com/dexori/real2sim-skill/blob/main/examples/grasp.csv).
- The 2026 Control award links to the [official recipient notice](https://www.robomaster.com/zh-CN/resource/pages/announcement/1959). The team’s competition results have a separate listing.
- `assets/` contains robot photographs, reports, the figure, and locally hosted fonts. The SIL Open Font License notices are in `assets/fonts/`.
