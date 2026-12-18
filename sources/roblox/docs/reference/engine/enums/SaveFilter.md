---
title: "SaveFilter"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SaveFilter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SaveFilter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SaveFilter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 98bc12b8b8bcc915d60f7eff1f25f84f5fb8a387b10e95caf20819f9d964261d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SaveFilter

Used by [`Class.DataModel.SavePlace`](../classes/DataModel.md) to determine the type of save operation
This enum determines which aspects of the current place are saved, based on
the following options.

- **Kind:** enum
- **Tags:** Deprecated
- **Deprecated:** This deprecated enum is used by [`Class.DataModel.SavePlace`](../classes/DataModel.md) which has also
been deprecated. Neither should be used in new work.

## Items

- **SaveWorld** (value 0) — Saves only the world-related data.
- **SaveGame** (value 1) — Saves only the game-related data.
- **SaveAll** (value 2) — Saves all data, including both world and game-related information.
