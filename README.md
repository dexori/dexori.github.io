# Dexuan Zheng

Personal research site for [dexori](https://github.com/dexori), focused on robotics, Real2Sim, and embedded control. [Live site](https://dexori.github.io/)

## Design

| Direction | Strength | Decision |
|---|---|---|
| Robot footage as the opening | Puts physical behavior in view immediately | Reserved for verified, publishable footage. Use the existing hardware photographs at native scale. |
| Technical dashboard | Makes measurements and controls easy to scan | Use its compact readout and theme control in the opening. |
| Research portfolio | Connects projects to evidence, code, papers, and their sources | Organizes the site from research interests and selected projects through publications, honors, and background. |

Inter is self-hosted. The light and dark color palettes share the same typography and layout. The page follows the system theme until the visitor sets a preference. Navigation, links, and the system theme also work with JavaScript disabled.

## Preview and publish

Run from the repository root and open http://127.0.0.1:8080/.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

GitHub Pages publishes the repository root from `main`. No build or third-party runtime dependency is required.

## Evidence

- The grasp-timing plots use the [synthetic Real2Sim Debug trace](https://github.com/dexori/real2sim-skill/blob/main/examples/grasp.csv).
- The Circleg paper and author order are recorded by [DBLP](https://dblp.org/rec/journals/ral/LuYLCYTZWZZ26.html) and [IEEE](https://doi.org/10.1109/LRA.2026.3741794).
- The personal Control award cites the [official DJI RoboMaster recipient notice](https://www.robomaster.com/zh-CN/resource/pages/announcement/1959). Team results appear separately.
- Original project photos, plots, and reports remain in `assets/`. The font licenses are in `assets/fonts/`.
