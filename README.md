# BrioJS playground

An in-browser IDE for [BrioJS](https://github.com/brio-js/brio-js) games, the demo games and their player. English is
the default language and Portuguese is complete (toggle in the header, or `?lang=pt`).

Live: <https://playground.briojs.gregorium.com/playground> (Vercel project `brio-js-preview`). The landing page is another
website, in [`brio-js/website`](https://github.com/brio-js/website); `/` redirects to it.

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Player | `play.html`, `src/play.ts` | Runs `public/games/<id>/` in an iframe with controls, features and credits |
| Playground | `playground.html`, `src/playground.ts`, `src/ide/` | Monaco editor, file tree, drag and drop assets, sandbox, console, zip export/import |
| Credits | `credits.html`, `src/credits.ts` | Every third-party asset, its author and license |
| VR check | `public/xr-check/` | Not linked: tries `@brio-js/xr` on a headset (Enter VR, thumbstick locomotion) with 6 to 1500 boxes, shadows, resolution scale and frame rate, then reports the device, the session (with the layer's framebuffer size and foveation) and the frame times as JSON to copy, listing every gap over 50 ms with the engine step, the browser's long tasks and the heap around it (`xrCheck.stall(ms)` in the console forces one) |

## Demo games

Each game is a normal BrioJS project (its own `index.html`, ES modules and assets) and opens in the playground with
its full source. All of them render through the WebGL2 backend only.

| Game | Look | Engine features |
| --- | --- | --- |
| `lumen-vigil` | 2D pixel art | sprites as lit GPU quads, sprite-sheet frames in a `BrioShader`, procedural floor shader, 8 point lights, pools of hundreds of monsters, uniform grid collisions |
| `araucaria-run` | 3D low poly | KayKit glTF models, procedural capybara and araucárias, shadows following the camera, fog, AgX tone mapping, sky and ground shaders |
| `prism-stack` | 3D neon glass | `"standard"` shading, neon edges and background as `BrioShader`s, orbiting point lights, runtime material colors, synthesized sounds |
| `comet-garden` | 2D risograph print | one `BrioShader` draws every shape (halftone, overprinted inks, no textures), gravity physics with a trajectory preview, moving planets, pointer input in world space |

Game URLs accept `?lang=pt`, `?demo=1` (attract mode) and, in Lumen Vigil, `?t=150` (start later in the night).

## How the playground runs code

Projects and files are stored in IndexedDB (`src/ide/db.ts`). The service worker `public/sw.js` serves
`/sandbox/<project>/<run>/<path>` from that database, injecting the `@brio-js/core` import map and
`public/sandbox-bridge.js` (console and error forwarding) into HTML. A new `<run>` id per Run gives the game a fresh
module graph. Nothing leaves the browser.

## Develop

```bash
bun install
bun run dev            # bundles the engine into public/engine/, then starts Vite
bun run build          # type check, engine, manifests and vite build into dist/ (what Vercel runs)
npm run test:e2e       # Playwright in Chromium with SwiftShader
```

The tests load every game in attract mode on WebGL2, the player and the other pages in both languages, a playground run
with error reporting, and the VR check on an emulated headset. Set `BRIO_E2E_CHROMIUM` to use a Chromium that is already
installed.

`scripts/build-engine.mjs` bundles `@brio-js/core` and `@brio-js/xr` (importing the engine through the page's import map)
and collects the engine's type declarations for the editor. `scripts/build-manifests.mjs` writes the `project.json` file
lists the playground uses to copy a game or template. `scripts/capture-posters.mjs` renders the posters from each game's
attract mode (run the dev server first). A new game also needs a card and its poster in `brio-js/website`.

## Engine version

Games and projects run the version of `@brio-js/core` pinned in `package.json`; Dependabot proposes the new version after
each engine release. Vercel previews use the `next` version of the engine when it is newer. To try a local engine build,
run `npm pack` in a checkout of `brio-js/brio-js` and `bun add --no-save <path to the .tgz>` here.

`@brio-js/xr` is pinned to a commit of its repository, because it is not on npm yet. Replace that with its version after
its first release.

## Assets and licenses

Credits live in `src/games.ts` and appear on the player and credits pages. Assets that may not be redistributed
(today the BDragon1727 holy spell sheets used by Lumen Vigil) are kept in `public/games/*/assets/vendor/`, which git
ignores: they reach the website only through a CLI deploy (`vercel deploy`) from a machine that has them. Without them the game uses plain glowing materials instead. The synthesized sounds of Prism Stack and Comet Garden,
the Capibrio illustrations and all code are original work under the repository's MIT license.
