---
title: The build
summary: Joins src/ into index.html, minified with every name kept, and checks the built page is up to date.
---
See [[build-and-tools|The build and the tools]].

@@ ^
The comment lists what goes in and how to run it: plain, `--dev` (unminified), `--check` (for CI), `--out=FILE`. The constants find the project folder and read the options.

@@ "export function numbered("
**`numbered(dir, ext)`**: every `NNNN-name` file under a folder and its subfolders, sorted by number. Two files with the same number would make the order ambiguous, so that's an error. **`jsFiles`** and **`cssFiles`** use it.

@@ "export function version("
**`version()`** reads the number from `VERSION = 'cherish-vN'` in `sw.js`. **`sources()`** reads the template, joins the stylesheets and the scripts, and puts the version in wherever `@@VERSION@@` appears.

@@ "async function esbuild()"
**Minifying.** `esbuild()` finds the esbuild package. **`minify(js, css)`** removes spaces, line breaks and comments and shortens syntax, but keeps every name. The script is wrapped in an arrow function only while esbuild works on it and unwrapped afterwards. (Cherish's own `(() => { … })()` is in the template, around where the script goes, so it's untouched.) A space after a custom property's colon (`--bg: #fff`) means nothing, and is dropped. Without esbuild, it writes the page unminified rather than failing.

@@ "export const page ="
**`page(S, js, css)`**: the template with the stylesheet and script put in.

@@ "async function main("
**`main()`**: with `--check`, builds in memory and compares with `index.html` (accepting either the minified or the `--dev` form), exiting with an error if they differ. Otherwise writes `index.html` and says how big it is and how many files went in.
