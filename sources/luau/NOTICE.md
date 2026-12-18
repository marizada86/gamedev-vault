# Notice — Luau source (unofficial)

This directory is an **unofficial derivative** of the Luau website content. It is not affiliated with, endorsed by or sponsored by Roblox Corporation or the Luau project. No Luau or Roblox logo is included.

## Origin

- Repository: https://github.com/luau-lang/site, commit `6bf9416e51eb1ef53f8161ddb31265c4719a26ae` (committed 2026-12-18, retrieved 2026-12-18).
- Official site: https://luau.org/ — every page's frontmatter carries `vault_source_url` (the pinned file) and `vault_page_url`.

## License (read from the upstream repository)

- The upstream `LICENSE.md` is the **MIT License**, "Copyright (c) 2019-2026 Roblox Corporation" and "Copyright (c) 1994-2019 Lua.org, PUC-Rio". It is reproduced unchanged in [`LICENSE`](LICENSE); keep it, with both copyright lines, in every copy.
- The upstream license file does not distinguish prose from code; it is applied here to all mirrored pages. This repository's own scripts are under the MIT License ([`../../LICENSE-TOOLS`](../../LICENSE-TOOLS)).

## Changes made

1. The original frontmatter (`slug`, `sidebar`, `date`) was replaced by a provenance block (`vault_*`, `tags`, `roles`); the date of news pages is kept as `vault_date`. An `# H1` with the title was added when the page had none.
2. The body is kept verbatim, except that local image links (`![alt](../../assets/...)`) were replaced by `*(image omitted: alt)*`, and links to `/images/...` were removed.
3. `.mdx` pages, images, fonts and site code (`astro`, `ts`) were not included. `INDEX.md` was generated.
4. Some pages use site-relative links (`/types/...`) that resolve on luau.org, not inside this vault.

## Original material

- [`curated/`](curated/) and [`INDEX.md`](INDEX.md): written or generated for this repository (MIT, [`LICENSE`](LICENSE)).

## Not audited

The terms of use of the Luau website and of Roblox services were not analysed; this vault relies on the license published in the upstream repository. This is not legal advice.
