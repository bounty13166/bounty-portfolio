# Bounty · Interactive portfolio

[**Explore the live portfolio ↗**](https://bounty-noureldin.pages.dev/) · [Jump into My world](https://bounty-noureldin.pages.dev/#world) · [Read the TypeScript sample](example/main.tsx)

I'm Noureldin, a software engineering student at the Egyptian Chinese University. I turned my skills section into a little world you can explore. Pick a landscape, open a block, or tap the character to say hello.

[![The Bounty portfolio homepage at sunset](gallery/home.jpg)](https://bounty-noureldin.pages.dev/)

## What I built

**React and TypeScript** manage the selected landscape, open folder, and character state. **CSS transforms** give the blocks depth. **GSAP and Lenis** handle the transitions between sections. I build with **Vite** and deploy to **Cloudflare Pages**.

![The Meadow landscape with five interactive skill blocks](gallery/meadow.jpg)

## Three decisions behind the interaction

- **Keep the latest selection.** On a slow connection, the first landscape you choose might finish loading last. I keep the current landscape visible while the next image decodes and check that the choice is still current before switching.
- **Pause work offscreen.** An intersection observer tracks whether the world is visible. I pause character movement when you scroll away or open a folder.
- **Make the blocks easy to tap.** On phones, the blocks move below the character into two rows. Each block is a button with an accessible name, and the landscape controls expose the selected state.

<p align="center">
  <img src="gallery/mobile-home.jpg" alt="Mobile layout of the portfolio homepage" width="38%">
  &nbsp;&nbsp;
  <img src="gallery/mobile.jpg" alt="Frost on a phone with the skill blocks arranged in two rows" width="38%">
</p>

## Explore the details

<details>
<summary>Switch from Meadow to Mesa</summary>

The controls stay in place as the landscape changes. Pick **Mesa** in [My world](https://bounty-noureldin.pages.dev/#world) and try switching back before the image finishes loading.

![The Mesa scene with the same five skill folders](gallery/mesa.jpg)

</details>

<details>
<summary>Beyond software engineering</summary>

I peaked at Radiant #433 in VALORANT and I'm working toward a spot on an esports team. I kept that part of my story in the footer so the projects stay front and center.

![The portfolio footer with the VALORANT rank](gallery/footer.jpg)

</details>

## Run a small example

[Last click wins](example/main.tsx) is a standalone React and TypeScript demo of the selection problem. It uses colors and predictable delays so you can reproduce the race without changing your network settings.

With Node.js 22.12 or newer and npm, run these commands from the repository root.

```sh
npm install
npm run dev
```

Open the local address Vite prints. Select **Amber** and immediately select **Sky**. Sky finishes in 150 ms. When Amber finishes after 1.5 seconds, the screen should still show Sky. Run `npm run build` to type-check and build the demo.

---

This repository contains the project walkthrough, screenshots, and standalone example. I keep the production source, original artwork, and character animations private.

© 2026 Noureldin (Bounty). All rights reserved for my original work.
