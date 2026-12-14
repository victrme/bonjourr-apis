# Bonjourr APIs

This is Bonjourr API system.

## Development

Bonjourr APIs needs both Node and Deno runtimes to work. Node for Cloudflare's wrangler, Deno for everything else.
- Install [Nodejs](https://nodejs.org/en)
- Then install [Deno runtime](https://deno.com/)
- Clone this repository
- Add a `.dev.vars` file to `/services/` with Unsplash, Pixabay, and Pexels API keys
- Install development dependencies using Deno with `deno install`
- Initialize linked submodules with `deno task init`
- Start a weather dev server with `deno task weather`
- Start a services dev server with `deno task services`

```yaml
# .dev.vars

UNSPLASH=string
PIXABAY=string
PEXELS=string
```

Following these steps, this is what your terminal should look like:

```bash
> curl -fsSL https://deno.land/install.sh | sh

# Archive:  /Users/.../.deno/bin/deno.zip
# Deno was installed successfully to /Users/.../.deno/bin/deno

> deno install

# ...

> deno task init

# git submodule update --init

# Cloning into '/Users/.../bonjourr-apis/services/src/favicon'...
# Cloning into '/Users/.../bonjourr-apis/services/src/quotes'...
# Cloning into '/Users/.../bonjourr-apis/services/src/suggestions'...
# Cloning into '/Users/.../bonjourr-apis/weather/meteo'...
# Submodule path 'services/src/favicon': checked out 'c97c4d14d08db2850d86bcc4d17d0806b62797bf'
# Submodule path 'services/src/quotes': checked out '6739fcbf34a7b2396a1dceaa7b9f5240de6b649f'
# Submodule path 'services/src/suggestions': checked out '97b2e286e0e0b33b9f3d93a01c5fba87dfbd3f9f'
# Submodule path 'weather/meteo': checked out '1c5322f4c915957b733c3047e9024b0a99dccb62'

> deno task services

# npx wrangler dev --cwd services

# Your worker has access to the following bindings:
# - Vars:
#  - UNSPLASH: "(hidden)"
#  - PIXABAY: "(hidden)"
#  - PEXELS: "(hidden)"
# 
# ⎔ Starting local server...
# [wrangler:inf] Ready on http://[IP_ADDRESS]:8787

# In a separate terminal:
> deno task weather

# npx wrangler dev --cwd weather

# ⎔ Starting local server...
# [wrangler:inf] Ready on http://[IP_ADDRESS]:8888
```

### Update

For skill issue reasons, bonjourr-apis does not automatically deploy remote apis updates.

To deploy a new update:

- Make sure remote apis are initialized using `git submodule update --init`
- Once added to your device, update with `git submodule update --remote`
- A submodule file should update showing the latest commit hash from the remote api
- Push a new commit with that file

```bash
> git submodule update --init

# ...
# see above

> git submodule update --remote

# Chemin de sous-module 'services/src/favicon' : '10f7fd5d8a714f358080b917c74c91b859ce3a88' extrait
```

## Deploy

### With Github Actions

Add repository secrets for Github Action in
[Settings > Secrets and Variables > Actions](https://github.com/victrme/bonjourr-apis/settings/secrets/actions):

- `CF_API_TOKEN`
- `CF_MAIN_ACCOUNT_ID`
- `UNSPLASH`
- `PIXABAY`
- `PEXELS`
