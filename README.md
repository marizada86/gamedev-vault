# gamedev-vault (unofficial)

Public, unofficial Markdown snapshots of game-engine documentation, built to be browsed in Obsidian and read by [ADD](https://github.com/guimariz/atena-driven-development) agents through local lexical retrieval. Each **source** is self-contained under `sources/<name>/` with its own pinned upstream commit, licenses, `NOTICE.md` and manifest.

| Source | Upstream | Prose license | Status |
|---|---|---|---|
| [`sources/roblox/`](sources/roblox/README.md) | Roblox/creator-docs | CC BY 4.0 (+ MIT code samples) | published (1,377 files) |
| [`sources/godot/`](sources/godot/README.md) | godotengine/godot-docs | CC BY 3.0 (+ MIT class reference) | published (1,639 files) |
| [`sources/luau/`](sources/luau/README.md) | luau-lang/site | MIT | published (61 files) |
| [`sources/rojo/`](sources/rojo/README.md) | rojo-rbx/rojo.space | MIT | in preparation (local, not published) |

Not affiliated with, endorsed by or sponsored by Roblox Corporation or the Godot Foundation. Licenses differ per source: read each `NOTICE.md` before reusing anything. This is not legal advice.

## Tools (Node ≥ 20, no dependencies)

```powershell
node tools/sync.cjs --source <name> --scope A     # rebuild one source from its pinned commit (verifies Git blob SHA-1)
node tools/check.cjs                              # hygiene for every source + repository (hashes, frontmatter, links, private markers)
node tools/install.cjs --source <name> <project> [--apply]   # copy one source into <project>/.atena/vault/research/<name>/
```

## Open in Obsidian

Open the repository folder as a vault and start at [INDEX.md](INDEX.md). Each source has its own `INDEX.md`. `.obsidian/app.json` asks for relative Markdown links and hides `tools/`. (Not verified in Obsidian.)

## Adding a source

A source needs a license read from the upstream repository, a fixable commit, and excludable media. Add `sources/<name>/vault.config.json` (with an `adapter` when the upstream is not Markdown/YAML in the Roblox layout), `LICENSE`, `NOTICE.md`, `README.md`, `curated/README.md`, then `sync` and `check`.

## Licenses

Each source's `LICENSE`/`LICENSE-CODE` apply to its mirrored content; `curated/`, `INDEX.md` and `maps/` of a source follow that source's prose license. `tools/` is MIT ([LICENSE-TOOLS](LICENSE-TOOLS)).
