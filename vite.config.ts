import { defineConfig } from "vite";
import { resolve } from "node:path";

// Four pages: the game player, the playground IDE (Monaco loads only there), the credits and the 404 page.
// The engine is bundled separately into public/engine/ (scripts/build-engine.mjs) and loaded at runtime through an
// import map, so the games and the sandbox run the same copy.
export default defineConfig({
    appType: "mpa",
    build: {
        target: "es2022",
        rollupOptions: {
            input: {
                play: resolve(__dirname, "play.html"),
                playground: resolve(__dirname, "playground.html"),
                credits: resolve(__dirname, "credits.html"),
                notfound: resolve(__dirname, "404.html"),
            },
        },
    },
    worker: { format: "es" },
    server: { port: 5173 },
});
