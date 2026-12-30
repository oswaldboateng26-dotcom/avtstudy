/**
 * Lets plain Node resolve the app's "@/..." imports.
 * Run every check with: for t in tests/*.test.mjs; do node --import ./tests/alias.mjs "$t"; done
 */
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";

const src = new URL("../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    if (!specifier.startsWith("@/")) return next(specifier, context);
    const path = specifier.slice(2);
    const file = ["", ".js", ".jsx"].map((ext) => new URL(path + ext, src)).find((url) => /\.jsx?$/.test(url.pathname) && existsSync(url));
    return next(file ? file.href : specifier, context);
  },
});