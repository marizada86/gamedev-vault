# Notice — Rojo source (unofficial)

This directory is an **unofficial derivative** of the Rojo documentation website. It is not affiliated with, endorsed by or sponsored by the Rojo project or its maintainers. No Rojo logo or image is included.

## Origin

- Repository: https://github.com/rojo-rbx/rojo.space, commit `8dbffe025b928e2ff62969b386813a88b5eb593f` (committed 2026-06-28, retrieved 2026-12-18).
- Official site: https://rojo.space/docs/ — every page's frontmatter carries `vault_source_url` (the pinned file) and `vault_page_url`.

## License (read from the upstream repository)

- The upstream `LICENSE.txt` is the **MIT License**, "Copyright (c) 2021 Lucien Greathouse". It is reproduced unchanged in [`LICENSE`](LICENSE); keep it in every copy.
- The upstream license file does not distinguish prose from code; it is applied here to all mirrored pages. This repository's own scripts are under the MIT License ([`../../LICENSE-TOOLS`](../../LICENSE-TOOLS)).
- The Rojo tool itself (a different repository, rojo-rbx/rojo) is MPL-2.0 and is **not** included.

## Changes made

1. The original frontmatter (`sidebar_position`, `slug`) was replaced by a provenance block (`vault_*`, `tags`, `roles`); an `# H1` with the title was added when missing.
2. Docusaurus/JSX scaffolding was removed or flattened: `import` lines, `<Tabs>`/`<TabItem>` (tab labels became bold lines), `<Link>` (became a Markdown link) and the `<iframe>` video (replaced by a marker). Admonitions (`:::info`) were kept as written.
3. Local images were replaced by `*(image omitted: alt)*`.
4. Only `docs/` (current version) was included; `versioned_docs` (Rojo 6 and 0.5), the blog, pages, images and site code were not. `INDEX.md` was generated.

## Original material

- [`curated/`](curated/) and [`INDEX.md`](INDEX.md): written or generated for this repository (MIT, [`LICENSE`](LICENSE)).

## Not audited

The terms of use of the Rojo website were not analysed; this vault relies on the license published in the upstream repository. This is not legal advice.
