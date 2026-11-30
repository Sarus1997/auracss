# create-auracss

Scaffold an AuraCSS starter project:

```sh
npm create @sarus1997/auracss@latest
```

Choose Vanilla HTML, Vite, React (Vite), or Next.js (App Router). To select a starter non-interactively:

```sh
npm create @sarus1997/auracss@latest my-app -- --template react
```

Each starter includes a responsive AuraCSS landing page with a live theme toggle, so the project has a complete local preview from the first run.

The generator can install dependencies after creating the project. Pass `--skip-install` to defer installation, or `--yes` to accept the defaults.

## Publishing

This package is published separately from `auracss-ui`. From this directory, publish it with:

```sh
npm publish --access public
```

After publication, `npm create @sarus1997/auracss@latest` will resolve to this package.
