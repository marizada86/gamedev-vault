---
title: "ActionOnStopSync"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ActionOnStopSync.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ActionOnStopSync.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ActionOnStopSync
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1772ed04fd0f511a01ae2d06ab14c37d11c9727b5a41c15ac065f2c34cecaaa5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ActionOnStopSync

Specifies how Roblox Studio handles local files when file sync stops.

- **Kind:** enum

## Description

Controls the behavior selected by the
[`ActionOnStopSync`](../classes/Studio.md) setting.

## Items

- **AlwaysAsk** (value 0) — Prompts before deleting local files when file sync stops.
- **KeepLocalFiles** (value 1) — Keeps local files when file sync stops.
- **DeleteLocalFiles** (value 2) — Deletes local files when file sync stops.
