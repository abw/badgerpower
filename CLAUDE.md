# CLAUDE.md

Source for https://badgerpower.com/: a one-page React site linking to the
documentation of Andy's modules, which are git submodules. README.md has the
steps for updating, deploying and adding a module. Keep it up to date.

## Commands

    pnpm dev              # https://badgerpower.local.wardley.org:4011
    pnpm lint
    pnpm build            # build:versions, then build:docs
    pnpm modules:update   # move submodules to the latest origin/master
    pnpm modules:status   # submodule commits not yet committed here
    bin/scaffold.js       # generate etc/httpd.conf and etc/vhost.conf

There are no tests. Check a change with `pnpm lint`, `pnpm build` and by
looking at the page in light and dark themes, including the menu.

## Layout

- `web/`: the site. `section/` has one file per section of the page, `site/`
  has the shared components, `svg/` the logos (imported with `?react`).
- `styles/badgerpower.scss`: all the styles, on top of badger-css.
- `config/site.yaml`: the list of modules, used by `bin/versions.js` and the
  scaffold templates. `config/deployment/*.yaml`: domain and SSL files.
- `scaffold/src/`: Nunjucks templates for the Apache configuration, rendered
  by `lib/Utils/Scaffold.js`.
- `modules/`: the submodules. Apache serves `modules/NAME/docs` as `/NAME/`.

## Things to know

- Never edit anything in `modules/`. Changes belong in that module's own
  repository, and its `docs/` must be built and pushed there.
- Generated, so don't edit: `html/` and `config/versions.json` (committed),
  `etc/httpd.conf` and `etc/vhost.conf` (ignored).
- `html/` is committed because it's what production serves. Nothing is built
  on the server, so a source change isn't live until `html/` is rebuilt,
  committed, pushed and pulled.
- The page shows the version in each submodule's `package.json`, which isn't
  always what's published on npm. The `@abw/*` packages in this
  `package.json` are separate: they're what the site itself is built with.
- A module is listed in four places: `.gitmodules`, `config/site.yaml`,
  `web/site/Menu.jsx` and a card in `web/section/`. Check they agree.
- The `ts` property on a card shows the Typescript logo.
- `@/...` aliases are in `aliases.js` (Vite) and `jsconfig.json` (editor).
  Keep them in step.
- `sass` is pinned to 1.78.0, like the other modules, because the stylesheets
  use `@import`. The `mixed-decls` warnings it can print are harmless, but
  are avoided by putting declarations before nested rules.
- `pnpm-workspace.yaml` exempts `@abw/*` from pnpm's minimum release age, so
  that new releases can be installed straight away.

## Code style

No semicolons, single quotes, 2-space indent, no final newline in the source
files. Imports are column-aligned. British English in prose.
