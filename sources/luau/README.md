# Luau source — `sources/luau/` of gamedev-vault (unofficial)

> Part of [gamedev-vault](../../README.md). Run the tools from the repository root with `--source luau`.

Unofficial Markdown snapshot of the content of the [Luau website](https://luau.org) (repository [luau-lang/site](https://github.com/luau-lang/site)), made to be read by people (Obsidian) and by [ADD](https://github.com/guimariz/atena-driven-development) agents (local lexical retrieval). Read [NOTICE](NOTICE.md) for the license and changes.

| Path | Content |
|---|---|
| `docs/` | Language documentation (`getting-started/`, `guides/`, `reference/`, `types/`) and release recaps (`news/`). MIT. |
| `INDEX.md` | Start page, generated. **Not Luau content.** |
| `curated/` | Reading notes (currently only a how-to-use page). |
| `manifest.json` | Pinned upstream commit and per-file hashes. |

## Use with an ADD project

```powershell
node tools/install.cjs --source luau <path-to-your-project>            # preview
node tools/install.cjs --source luau <path-to-your-project> --apply    # copy into .atena/vault/research/luau/
atena-add index <path-to-your-project> --apply
atena-add search <path-to-your-project> "type refinements" --role miyazaki
```

## Rebuild

```powershell
node tools/sync.cjs --source luau --scope A     # downloads the pinned commit; verifies each file's Git blob SHA-1
node tools/check.cjs --source luau
```
