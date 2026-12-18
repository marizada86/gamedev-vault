# Notice and attribution

**This is an unofficial derivative. It is not affiliated with, sponsored by or endorsed by Roblox Corporation.**
"Roblox" and related names are trademarks of Roblox Corporation, used here only to identify the source.

## Source material

The contents of `docs/` are derived from the **Roblox Creator Documentation**, published as open source at
<https://github.com/Roblox/creator-docs> (pinned commit `e41b664146e83b096baa73e93625817208c64295`, 2026-12-18; the
documentation site is <https://create.roblox.com/docs>).

- **Prose** is © Roblox Corporation and licensed under the
  [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/) (CC BY 4.0).
  The full text is in [`LICENSE`](LICENSE), copied unchanged from the upstream repository.
- **Code samples** are licensed under the MIT License, "Copyright (c) 2023 Roblox Corporation". The text is in
  [`LICENSE-CODE`](LICENSE-CODE), copied unchanged from the upstream repository.

Each mirrored file records its origin in its frontmatter: `vault_source_path`, `vault_source_url` (a permalink at the pinned
commit), `vault_page_url`, `vault_commit`, `vault_license` and `vault_upstream_sha256` (SHA-256 of the upstream file).
[`manifest.json`](manifest.json) lists every file with the upstream Git blob SHA-1 it was checked against.

## Changes made to the source material (CC BY 4.0, section 3(a)(1)(B))

1. **Selection.** Only English text pages from some sections were taken (see the README for the list). Images, videos and
   other binary files were not copied. The upstream contributor `README.md` files were left out.
2. **Markdown pages** (`docs/**/*.md` from `*.md` upstream): the body text is unchanged except for items 5 and 6 below. Added: the `roles`/`vault_*`
   frontmatter keys (including `tags`), and a level-1 heading with the page title when the page had none.
3. **API reference pages** (`docs/reference/engine/**` from `*.yaml` upstream): the structured YAML was converted to
   Markdown. Text fields (summaries, descriptions, parameter text) are copied verbatim; section headings, lists and
   formatting were added. In descriptions, Markdown headings were shifted deeper so they do not outrank the page structure.
   Enum items without extra fields are shown as a compact list. Long lists of descendant classes (80+) are replaced by a count.
4. **Video pages** (`docs/videos/**`) are the spoken-caption pages Roblox publishes in the same repository. Roblox notes
   that API names in captions can be wrong. They were not re-transcribed.
5. **Cross-reference links.** Roblox's inline tokens such as `` `Class.Name` ``, `` `Enum.Name.Item|label` ``, `` `Datatype.Name` ``, `` `Library.name` ``
   and `` `Global.Name` `` (rendered as links on the official site) were converted to relative Markdown links to the mirrored page when
   it exists; the displayed text is the token or its label. Tokens without a mirrored target are unchanged.
6. **Images.** `<img>` tags and local image links were replaced by a short text placeholder (`[image not included: <alt text>]`).
7. **Tags.** A `tags` frontmatter list (`roblox`, `roblox/guide`, `roblox/video`, `roblox/api/<kind>`) was added to every page.
8. The upstream YAML files state they are automatically generated; the converted pages are therefore also machine-derived.

No change is intended to alter the meaning of the source. If this copy and the live documentation disagree, **the live
documentation is correct**. Report documentation errors to Roblox, not here.

## Original material in this repository

- [`curated/`](curated/) — notes written for this repository (topic maps, a glossary, and lessons from a private Roblox project).
  Licensed CC BY 4.0 ([`LICENSE`](LICENSE)). They are navigation aids and personal practice notes, not Roblox documentation.
- [`INDEX.md`](INDEX.md) and [`maps/`](maps/) — generated start page and A–Z lists built from the titles and the first sentence of each
  mirrored API summary. CC BY 4.0 for this arrangement; the quoted sentences remain © Roblox Corporation under CC BY 4.0.
- [`eval/`](eval/) here, and [`tools/`](../../tools/) at the repository root — scripts under the MIT License ([`LICENSE-TOOLS`](../../LICENSE-TOOLS)).

## Not audited

Upstream pages may embed or link third-party material (for example linked YouTube videos or external resources). This
repository does not copy those items, and a text scan of the mirrored pages found no separate third-party license notice,
but the pages were not audited line by line. Roblox's Terms of Use
govern use of the platform itself and were not analysed here. This notice is not legal advice.

## Removal

If you hold rights in any content here and want it removed, open an issue on this repository.
