# Notice — Godot source (unofficial)

This directory is an **unofficial derivative** of the Godot Engine documentation. It is not affiliated with, endorsed by or sponsored by the Godot Foundation or the Godot Engine contributors. No Godot logo is included.

## Origin

- Repository: https://github.com/godotengine/godot-docs, commit `a272665d44635ec24da0d73835198b3273c58053` (committed 2026-12-10, retrieved 2026-12-18).
- Official site: https://docs.godotengine.org/ — every page's frontmatter carries `vault_source_url` (the pinned file) and `vault_page_url`.

## Licenses (read from the upstream repository)

- **Prose:** all content except `classes/` is licensed under Creative Commons Attribution 3.0 Unported (CC BY 3.0) and is to be attributed to **"Juan Linietsky, Ariel Manzur and the Godot community"** (upstream README, License section). Full text: [`LICENSE`](LICENSE), identical to upstream `LICENSE.txt`.
- **Class reference (`docs/classes/`):** distributed under the MIT license with the same authors (same upstream README section). The upstream docs repository does not carry a separate MIT file; [`LICENSE-CODE`](LICENSE-CODE) is the `LICENSE.txt` of https://github.com/godotengine/godot read on 2026-12-18 (not pinned to the docs commit).
- This repository's own scripts are under the MIT License ([`../../LICENSE-TOOLS`](../../LICENSE-TOOLS)).

## Changes made (CC BY 3.0 requires indicating them)

1. reStructuredText converted to Markdown with a script (`tools/lib/rst-to-md.cjs`): titles, code blocks, admonitions, tables and links were re-expressed; text and code are kept verbatim.
2. Sphinx roles (`:ref:`, `:doc:`, `:abbr:`…) became relative links when the target page is in this source, or inline code otherwise; links to a member anchor point to its class page.
3. Images, figures, videos and the files under `_static/`, `img/` and tool directories were not included.
4. A YAML frontmatter block with provenance (`vault_*`), `tags` and `roles` was added to every page; an `INDEX.md` and `maps/` were generated.
5. Known limitation: a few constructs the converter does not model (nested `tabs`, some directives inside literal blocks) can leave reStructuredText markers in the text.

## Original material

- [`curated/`](curated/), [`INDEX.md`](INDEX.md) and [`maps/`](maps/): written or generated for this repository (CC BY 3.0, [`LICENSE`](LICENSE)); the maps quote the first line of each class description.

## Not audited

The Godot website terms of use were not analysed; this vault relies on the licenses published in the upstream repository. This is not legal advice.
