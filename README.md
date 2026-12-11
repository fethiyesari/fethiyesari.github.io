# fethiyesari.github.io

My personal portfolio: the apps I've shipped, the projects I've worked on, and my experience.

**Live site:** [fethiyesari.github.io](https://fethiyesari.github.io) (Turkish) · [English](https://fethiyesari.github.io/en/)

## What's inside

- Project pages for Hibi, Net Sayacım, SafetyWatch AI and Ebru, each with a short video, screenshots and notes on what I built
- Turkish and English versions of every page
- Light and dark themes that follow the device setting
- A layout that works on phones and desktops

## How it's built

Plain HTML and CSS with a small script for the cursor sparkles. There is no framework and no build step, and the site is served by GitHub Pages straight from the `main` branch.

```
index.html          Turkish homepage
en/                 English homepage and project pages
projects/           Turkish project pages
css/style.css       All styles, including the dark theme
js/fairy-dust.js    Cursor sparkle trail
assets/             CVs, logos, screenshots and videos
```

## Running it locally

From the repository folder:

```
python -m http.server 8080
```

Then open http://localhost:8080.
