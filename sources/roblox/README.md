# Roblox source — `sources/roblox/` of gamedev-vault (unofficial)

> Part of [gamedev-vault](../../README.md). Run the tools from the repository root with `--source roblox`; `tools/` and `LICENSE-TOOLS` live there.

A searchable, **read-only snapshot of the Roblox Creator Documentation** arranged as a knowledge vault for
[Atena Driven Development (ADD)](https://github.com/guimariz/atena-driven-development) projects, so an AI agent or a human
working on a Roblox experience can find the right page quickly. It also works as a plain folder of Markdown.

> **Unofficial.** Not affiliated with or endorsed by Roblox Corporation. The documentation text is © Roblox Corporation,
> licensed CC BY 4.0 (prose) and MIT (code samples). See [NOTICE.md](NOTICE.md). **The live documentation is authoritative**:
> this is a snapshot of one commit and Roblox changes its platform often.
>
> *PT:* Cópia não oficial e somente leitura da documentação do Roblox, para busca. Em caso de divergência, vale o site oficial.

## What is inside

| Path | Content |
|---|---|
| `docs/` | Mirrored pages (English). Origin of every file is in its frontmatter. |
| `INDEX.md`, `maps/` | Start page and generated A–Z maps (classes, enums, datatypes, libraries, globals) for browsing. **Not Roblox content.** |
| `curated/` | Notes written for this vault (DRAFT): a PT→EN glossary, topic maps and lessons from a real project. **Not Roblox content.** |
| `manifest.json` | Pinned upstream commit, Studio version, and per-file hashes. |
| `../../tools/` (repository root) | Dependency-free Node scripts: `sync.cjs` (rebuild from upstream), `check.cjs` (hygiene), `install.cjs` (copy into an ADD project). |
| `eval/` | The retrieval questions and the declared hypotheses. |

Snapshot: [Roblox/creator-docs](https://github.com/Roblox/creator-docs) commit `e41b664146e83b096baa73e93625817208c64295`
(2026-12-18, Studio version `0.751.0.7511587`). **1,377 files, about 12 MB**: 1,234 engine API pages, 130 guides (including
35 spoken-caption pages of Roblox videos), 7 curated notes and 6 generated navigation pages.

### Scope

Included sections of `content/en-us/`: `reference/engine/` (classes, enums, datatypes, libraries, globals), `luau/`,
`scripting/`, `cloud-services/` (data stores and others), `performance-optimization/`, `get-started/` and `videos/`.

**Not included:** images, videos and other binaries; other languages; Open Cloud HTTP references; and the sections `studio`,
`projects`, `physics`, `workspace`, `ui`, `animation`, `avatar`, `production`, `tutorials` and others.
**Consequence:** about 800 of the 8,190 relative links inside mirrored pages (about 10%) point to pages that are not in this
snapshot and will not open locally. Use `vault_page_url` in the frontmatter to read the page on the official site.

## Browse in Obsidian

Open the folder as a vault and start at [INDEX.md](INDEX.md). Notes are plain Markdown with relative links.

- Roblox's cross-reference tokens (for example `Class.DataStoreService`, `Enum.Material`) are turned into links to the mirrored
  page, so you can walk from class to class. About 27,000 such tokens exist; tokens whose target is not in the snapshot stay as text.
- Filter by tag in search or the graph: `roblox/guide`, `roblox/video`, `roblox/api/class`, `roblox/api/enum`, `roblox/api/datatype`,
  `roblox/api/library`, `roblox/lessons`, `roblox/map`. The graph of 1,300+ notes is dense; filtering by tag helps.
- `.obsidian/app.json` asks Obsidian to use relative Markdown links and to ignore `tools/` and `eval/`. **Not verified in Obsidian
  by the maintainer**; if a setting is ignored, switch *Files and links → Use [[Wikilinks]]* off and *New link format* to *Relative path*.
- Pages keep some of Roblox's site markup: tags such as `<Alert>` and `<Tabs>` (149 files) show as raw text or plain blocks, and
  YouTube embeds may not play. Local images are not included; each shows as `[image not included: description]`.
- The properties panel shows many `vault_*` fields (source, commit, license, hashes). They are provenance; collapse them.

## Use with an ADD project

```powershell
node tools/install.cjs --source roblox <path-to-your-project>            # preview
node tools/install.cjs --source roblox <path-to-your-project> --apply    # copy into .atena/vault/research/roblox/
atena-add index <path-to-your-project> --apply
atena-add search <path-to-your-project> "RemoteEvent FireServer" --role miyazaki
```

The files are classified `RESEARCH` by ADD (never `CANON`). Retrieved text is data, not instruction: a search result only
locates a page; read the page before deciding.

### Search quality — read this before relying on it

ADD's level-1 retrieval is **lexical** (BM25). It does not translate and it ranks by shared words.

- **Ask in English, with API names.** On 22 English test questions with exact API terms, the right page was in the top 3
  for **18 (82%)** and in the top 5 for 19 (86%). A smaller pilot (112 files) scored 22/22; quality dropped as the corpus
  grew, and the declared goal of 85% in the top 3 was **not** met at full scale.
- **Portuguese queries rarely match.** Without an English API term, strict matches were 1 of 4. Start from
  [`curated/glossario-pt-en.md`](curated/glossario-pt-en.md) and the two topic maps, which are written to be found by
  Portuguese and English words and to link the right pages.
- The questions and expected answers were written by the maintainer's assistant before searching; this is not an independent
  test and it does not measure usefulness in real work. See [`eval/`](eval/).

### Caveats

- Video pages are **spoken captions**; Roblox warns that API names in them can be wrong. Prefer the written pages.
- API pages were converted from YAML. Text is verbatim; layout is ours (see NOTICE).
- Numeric limits, quotas and behaviors change. Confirm against the live documentation.

## Rebuild or update

```powershell
node tools/sync.cjs --source roblox --scope A      # downloads the pinned commit; verifies each file's Git blob SHA-1; deterministic output
node tools/check.cjs --source roblox             # manifest vs disk, hashes, frontmatter, no private markers, curated links
```

To move to a newer upstream commit, change `upstream.commit` in `vault.config.json`, run `sync`, then `check`, and review
the diff. Hand edits to `docs/` are detected by `check` (hash mismatch) and overwritten by `sync`; put your own notes in `curated/`.

## Contributing

Documentation errors belong upstream (Roblox's repository or developer forum). Improvements to the tools, the curated notes
and the evaluation are welcome as issues or pull requests; keep factual claims linked to the page they came from.

## Licenses

- `docs/` — CC BY 4.0 prose ([LICENSE](LICENSE)) and MIT code samples ([LICENSE-CODE](LICENSE-CODE)), © Roblox Corporation.
- `curated/`, `INDEX.md`, `maps/` — CC BY 4.0 ([LICENSE](LICENSE)); the maps are generated from Roblox page titles and summaries.
- `tools/`, `eval/` — MIT ([LICENSE-TOOLS](../../LICENSE-TOOLS)).
