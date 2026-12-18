---
title: "RejectCharacterDeletions"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RejectCharacterDeletions.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RejectCharacterDeletions.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RejectCharacterDeletions
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 47ecb22a20ecbdd328cddc731de76cff911e78d2fd172af571c583324fa1d99d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RejectCharacterDeletions

Controls whether the server rejects client attempts to delete player
characters.

- **Kind:** enum

## Description

Determines whether the server rejects client replication requests that would
delete player character models from the workspace. This enum is used by
[`Class.Workspace.RejectCharacterDeletions`](../classes/Workspace.md).

## Items

- **Default** (value 0) — Uses the engine-default behavior (currently equivalent to `Enabled`).
- **Disabled** (value 1) — The server does not reject character deletion requests from clients.
- **Enabled** (value 2) — The server rejects client attempts to delete player characters.
