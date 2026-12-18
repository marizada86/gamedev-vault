# Rojo source — `sources/rojo/` of gamedev-vault (unofficial)

> Part of [gamedev-vault](../../README.md). Run the tools from the repository root with `--source rojo`.

Unofficial Markdown snapshot of the current [Rojo documentation](https://rojo.space/docs/) (repository [rojo-rbx/rojo.space](https://github.com/rojo-rbx/rojo.space)), made to be read by people (Obsidian) and by [ADD](https://github.com/guimariz/atena-driven-development) agents (local lexical retrieval). Read [NOTICE](NOTICE.md) for the license and changes.

| Path | Content |
|---|---|
| `docs/` | The 11 pages of the current docs (getting started, project format, sync details, properties, workflows, upgrade, alternatives, help). MIT. |
| `INDEX.md` | Start page, generated. **Not Rojo content.** |
| `curated/` | Reading notes (currently only a how-to-use page). |
| `manifest.json` | Pinned upstream commit and per-file hashes. |

## Use with an ADD project

```powershell
node tools/install.cjs --source rojo <path-to-your-project>            # preview
node tools/install.cjs --source rojo <path-to-your-project> --apply    # copy into .atena/vault/research/rojo/
atena-add index <path-to-your-project> --apply
atena-add search <path-to-your-project> "project file tree" --role miyazaki
```

## Rebuild

```powershell
node tools/sync.cjs --source rojo --scope A     # downloads the pinned commit; verifies each file's Git blob SHA-1
node tools/check.cjs --source rojo
```
