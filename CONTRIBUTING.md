# Contributing

Thanks for being willing to contribute! If this is your first pull request, this free series is a
good start: [How to Contribute to an Open Source Project on GitHub][egghead].

## Setup

The Node.js and pnpm versions are pinned in `mise.toml`. With [mise](https://mise.jdx.dev) installed:

```sh
mise install
pnpm install
```

## Checks

CI runs all of these on every pull request:

```sh
pnpm check          # lint and formatting (pnpm check:fix to apply fixes)
pnpm typecheck
pnpm test           # pnpm test:watch while developing
pnpm build
pnpm check:package  # validates the built package, run after pnpm build
```

If you change an animation on purpose, update its snapshot with `pnpm test -u`.

## Adding a loader

1. Create `src/<Name>/index.tsx` and `src/<Name>/style.ts`, using an existing loader as a template.
2. Export it from `src/index.ts`. The tests in `test/loaders.test.tsx` pick it up from there; only the
   expected number of loaders needs changing.
3. Add it to the list in `README.md`.

## Commit messages and releases

Merging to `master` publishes to npm automatically through [semantic-release][semantic-release], and the
commit messages decide the version:

- `fix: ...` releases a patch
- `feat: ...` releases a minor
- a `BREAKING CHANGE: ...` footer releases a major
- `chore: ...`, `docs: ...`, `ci: ...` and the like release nothing

[egghead]: https://egghead.io/courses/how-to-contribute-to-an-open-source-project-on-github
[semantic-release]: https://semantic-release.gitbook.io
