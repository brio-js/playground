// Bundles the installed engine into public/engine/, where the demo games, the player and the playground sandbox load
// it at runtime through an import map:
//   public/engine/brio.js       @brio-js/core as one ES module (the WebGL2 / Canvas2D backends stay as lazy chunks)
//   public/engine/brio-xr.js    @brio-js/xr, importing the engine as "@brio-js/core" (from the page's import map)
//   public/engine/types.json    { "<path>.d.ts": source } of @brio-js/core, for the editor's IntelliSense
//   public/engine/version.json  the engine version this site was built with
import { build } from "vite";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "engine");
const core = join(root, "node_modules", "@brio-js", "core");
// Installed from its Git repository until its first npm release, so there is no dist/: Vite compiles the source
const xr = join(root, "node_modules", "@brio-js", "xr");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

function bundle(entry, name, external) {
    return build({
        configFile: false,
        logLevel: "warn",
        root,
        publicDir: false,
        build: {
            outDir: out,
            emptyOutDir: false,
            sourcemap: true,
            minify: true,
            target: "es2022",
            lib: { entry, formats: ["es"], fileName: () => name },
            rollupOptions: { external, output: { chunkFileNames: "chunks/[name]-[hash].js" } },
        },
    });
}
await bundle(join(core, "dist", "index.js"), "brio.js", []);
await bundle(join(xr, "src", "index.ts"), "brio-xr.js", ["@brio-js/core"]);

const types = {};
for (const path of readdirSync(join(core, "dist"), { recursive: true })) {
    if (path.endsWith(".d.ts")) types[path.split("\\").join("/")] = readFileSync(join(core, "dist", path), "utf8");
}
writeFileSync(join(out, "types.json"), JSON.stringify(types));
const { version } = JSON.parse(readFileSync(join(core, "package.json"), "utf8"));
writeFileSync(join(out, "version.json"), JSON.stringify({ version, built: new Date().toISOString() }));
console.log(`engine ${version}: ${Object.keys(types).length} declaration files -> public/engine/`);
