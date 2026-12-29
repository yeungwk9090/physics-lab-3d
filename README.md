# Physics Lab 3D — High School Virtual Laboratory Portal

A unified portal directing students and teachers to all **6 Interactive 3D High School Physics Laboratories** (**144 interactive 3D experiments** in total), aligned with **HKDSE / A-Level / IB / AP Physics** in **English / 繁體中文 / 简体中文**.

- **Main Portal Website:** https://yeungwk9090.github.io/physics-lab-3d/

## Included 3D Physics Laboratories

| HKDSE Unit | Laboratory | Experiments | Live Website |
| :--- | :--- | :---: | :--- |
| **Unit I** | Heat & Gases Lab 3D | 24 | https://yeungwk9090.github.io/heat-gases-lab-3d/ |
| **Unit II** | Mechanics Lab 3D | 24 | https://yeungwk9090.github.io/mechanics-lab-3d/ |
| **Unit III-A** | Waves & Sound Lab 3D | 24 | https://yeungwk9090.github.io/waves-lab-3d/ |
| **Unit III-B** | Optics Lab 3D | 24 | https://yeungwk9090.github.io/optics-lab-3d/ |
| **Unit IV** | Electromagnetism Lab 3D | 24 | https://yeungwk9090.github.io/em-lab-3d/ |
| **Unit V** | Radioactivity & Nuclear Lab 3D | 24 | https://yeungwk9090.github.io/nuclear-lab-3d/ |

## Key Portal Features

- **Unified 6-Lab Hub:** Curriculum-ordered cards with official SVG emblems, thematic topic groups, featured quick-jump links, and live animated physics previews.
- **Full 144-Experiment Index & Search (`/` or `⌘K`):** Instantly search across all 144 simulations in English, Traditional Chinese, or Simplified Chinese and deep-link directly into the chosen experiment (`#exp=...`).
- **Automatic Theme & Language Sync:** Switching between **Dark Lab** and **Bright Classroom Projector** mode or **EN / 繁 / 简** automatically forwards `#lang=...&theme=...` into any launched laboratory.
- **Zero-Build Static Site:** Pure HTML, CSS, and ES Modules — ready for GitHub Pages or any static web server.

## Running Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
