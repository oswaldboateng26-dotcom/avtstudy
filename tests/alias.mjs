/**
 * Lets plain Node resolve the app's "@/..." imports.
 * Run every check with: for t in tests/*.test.mjs; do node --import ./tests/alias.mjs "$t"; done
 *
 * Content modules import their siblings without a file extension, which Vite
 * resolves and plain Node does not. Resolving both here lets a test import the
 * course content itself, so a visual can be checked against the real lesson it
 * claims to belong to.
 */
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";

const src = new URL("../src/", import.meta.url);

const withExtension = (url) =>
  ["", ".js", ".jsx", "/index.js"].map((ext) => new URL(url.href.replace(/\/$/, "") + ext)).find((candidate) => existsSync(candidate) && /\.jsx?$/.test(candidate.pathname));

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) {
      const file = withExtension(new URL(specifier.slice(2), src));
      return next(file ? file.href : specifier, context);
    }
    if (specifier.startsWith(".") && !/\.(js|jsx|mjs|json|css)$/.test(specifier)) {
      const file = withExtension(new URL(specifier, context.parentURL));
      if (file) return next(file.href, context);
    }
    return next(specifier, context);
  },
});