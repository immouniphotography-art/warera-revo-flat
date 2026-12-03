
import { defineConfig } from "vite";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

const STATIC_FILES = [
  "sw.js",
  "manifest.webmanifest",
  "1795970383715.jpg"
];

function copyRootStaticFiles() {
  let outDir = resolve(root, "dist");

  return {
    name: "copy-root-static-files",
    apply: "build",

    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },

    closeBundle() {
      mkdirSync(outDir, { recursive: true });

      for (const name of STATIC_FILES) {
        const from = resolve(root, name);

        if (!existsSync(from)) {
          throw new Error(
            `Fichier statique manquant à la racine du dépôt : ${name}`
          );
        }

        copyFileSync(from, resolve(outDir, name));
      }
    }
  };
}

export default defineConfig({
  base: "/warera-revo-flat/",
  publicDir: false,
  plugins: [copyRootStaticFiles()]
});

