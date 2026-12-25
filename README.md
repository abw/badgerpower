# Badger Power

This is the source for the https://badgerpower.com/ web site.

The site is a single page (in `web`) with links to the documentation for each
of the modules. The modules are git submodules (in `modules`) and the
documentation is whatever is in the `docs` directory of each one. Apache
serves it all as static files.

# Updating the Site

Do this when new versions of any of the modules have been released.

**1. In each module**, build the documentation and push it to `master`. This
site uses the `docs` directory committed there. It doesn't build them.

**2. Update the submodules** to the latest `master`, and see what changed.

```bash
$ pnpm modules:update
$ pnpm modules:status
```

**3. Update the dependencies** that this site uses.

```bash
$ pnpm outdated
$ pnpm update             # updates within the version ranges in package.json
$ pnpm update --latest    # also allows new major versions
$ pnpm audit
```

`sass` should stay at 1.78.0, the same as the other modules. Later versions
complain about `@import`. Put it back if `--latest` changes it.

**4. Build the site.** This writes the module version numbers to
`config/versions.json` and then builds the site into `html`. Always do this
after updating the submodules or the site will show the old version numbers.

```bash
$ pnpm lint
$ pnpm build
$ pnpm preview
```

The preview only has the front page. The links to the modules need Apache.

**5. Commit and push**, including the `modules`, `config/versions.json` and
`html`.

```bash
$ git add -A
$ git status
$ git commit -m "New versions of modules"
$ git push
```

# Deploying

Nothing is built on the server. Log in, go to the directory where the site is
checked out, and pull the changes.

```bash
$ git pull
$ git submodule update --init
```

Don't use `pnpm modules:update` on the server. It could check out something
newer than the versions that were committed.

That's all, unless a module has been added or removed, or anything in
`scaffold` or `config/deployment` has changed. In that case you also need to
regenerate the Apache configuration, check it and reload Apache.

```bash
$ pnpm install
$ bin/scaffold.js
$ sudo apachectl configtest
$ sudo apachectl graceful
```

Then check that https://badgerpower.com/ shows the new version numbers.

# Adding a Module

1. Add the submodule:
   `git submodule add https://github.com/abw/NAME.git modules/NAME`
2. Add it to `config/site.yaml`. This is used for the version numbers and the
   Apache configuration.
3. Add a logo to `web/svg`.
4. Add a card to `web/section/Javascript.jsx` or `web/section/Design.jsx`. Add
   the `ts` property if it's written in Typescript.
5. Add it to the menu in `web/site/Menu.jsx`.
6. Build and deploy as above, including the Apache steps.

The documentation must be built to run from `/NAME/`, e.g. using the `base`
option in Vite.

# Setting Up a New Checkout

Check out the repository and the submodules, and install the dependencies.

```bash
$ git clone https://github.com/abw/badgerpower.git
$ cd badgerpower
$ git submodule update --init
$ pnpm install
```

## Development

Run the site in development mode.

```bash
$ pnpm dev
```

It runs at https://badgerpower.local.wardley.org:4011/ which resolves to
your own machine. The certificate isn't in the repository. Create one using
[mkcert](https://github.com/FiloSottile/mkcert), otherwise it uses http.

```bash
$ cd etc
$ mkcert badgerpower.local.wardley.org
```

## Apache

This is needed on the server, and in development if you want the links to the
modules to work. Run the setup script and answer the questions, then scaffold
the configuration files.

```bash
$ bin/setup.js
$ bin/scaffold.js
```

Create a symbolic link from your Apache directory (e.g.
`/etc/apache2/sites-enabled`) to the `etc/vhost.conf` file and reload Apache.
