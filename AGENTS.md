## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

After every code change, start or reuse the local development server and load the updated site in the
integrated `@Browser`. Verify the changed page is visible before reporting the work as complete.

## Publishing

The root-level `gh_pat.env` file contains the GitHub personal access token.
Never open, print, log, source, or add this file to the repository.

After verifying the site with `pnpm build`, publish approved changes using the token only for the
configured GitHub remote:

```sh
IFS= read -r GH_PAT < gh_pat.env
export GH_PAT
git -c credential.helper='!f() { test "$1" = get && printf "username=x-access-token\\npassword=%s\\n" "$GH_PAT"; }; f' push origin main
unset GH_PAT
```

Do not use `git config credential.helper` for this: the command above keeps the token out of the
repository configuration and terminal output.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
