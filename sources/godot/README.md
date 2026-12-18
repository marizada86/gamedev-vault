# Godot source — `sources/godot/` of gamedev-vault (unofficial)

> Part of [gamedev-vault](../../README.md). Run the tools from the repository root with `--source godot`.

Unofficial Markdown snapshot of the [Godot Engine documentation](https://github.com/godotengine/godot-docs), made to be read by people (Obsidian) and by [ADD](https://github.com/guimariz/atena-driven-development) agents (local lexical retrieval). Read [NOTICE](NOTICE.md) for licenses and changes.

| Path | Content |
|---|---|
| `docs/` | Mirrored pages: `classes/` (class reference, MIT) and the manual (`getting_started/`, `tutorials/`, `engine_details/`, `about/`, `community/`; CC BY 3.0). |
| `INDEX.md`, `maps/` | Start page and a generated A–Z class map. **Not Godot content.** |
| `curated/` | Reading notes (currently only a how-to-use page). |
| `manifest.json` | Pinned upstream commit and per-file hashes. |

Snapshot: godot-docs commit `a272665d44635ec24da0d73835198b3273c58053` (2026-12-10).

## Use with an ADD project

```powershell
node tools/install.cjs --source godot <path-to-your-project>            # preview
node tools/install.cjs --source godot <path-to-your-project> --apply    # copy into .atena/vault/research/godot/
atena-add index <path-to-your-project> --apply
atena-add search <path-to-your-project> "CharacterBody2D move_and_slide" --role miyazaki
```

## Rebuild

```powershell
node tools/sync.cjs --source godot --scope A     # downloads the pinned commit; verifies each file's Git blob SHA-1
node tools/check.cjs --source godot
```

## Limits

Snapshot of one commit; the official documentation prevails. Retrieval is lexical and English-only; measured results are in `eval/` once the evaluation runs. Images are not included.
