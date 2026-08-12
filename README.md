# Ask the Dad Joke

Interactive dad-joke web app used to test **Grok Bot ↔ GitHub** integration (including driving the build from the Grok Bot experience on iPhone).

**Live site:** https://siriusbontea.github.io/dad-jokes-test-repo/

## Why this repo exists

This repository was created as a hands-on check that Grok Bot can:

1. Create a GitHub repository on a connected account
2. Populate it with a real front-end project (HTML, CSS, JavaScript, graphics)
3. Publish it with GitHub Pages
4. Produce a phone-friendly URL that works from iOS Safari

The implementation was requested and coordinated from the Grok Bot interface (including the iPhone app), not by hand-editing files in a desktop IDE.

## Features

- **Ask** reveals the punchline plus a matching SVG illustration
- **Next joke** advances through a shuffled deck (15 jokes)
- Responsive, mobile-first layout with large tap targets
- Self-contained static site (no build step, no API keys)

## Run locally

Open `index.html` in a browser, or from this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Stack

- Plain HTML / CSS / JavaScript
- Custom illustrations generated with Grok Imagine for each joke
- Images stored in-repo under `assets/jokes/` (no external image CDN)
- GitHub Pages from the `main` branch root
- MIT License

## License

MIT © Sirius T. Bontea — see [LICENSE](./LICENSE).
