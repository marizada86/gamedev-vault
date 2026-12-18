---
title: "DefaultScriptSyncFileType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DefaultScriptSyncFileType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DefaultScriptSyncFileType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DefaultScriptSyncFileType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ee92645ead219c304cba1b29a9bc53589e5efd87adc470551e0f9c2954d1b9a9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DefaultScriptSyncFileType

Controls the file extension used when Studio's script sync feature saves
script instances to the filesystem.

- **Kind:** enum

## Description

Specifies whether Studio writes synced script files with a `.lua` or `.luau`
extension when using the file sync (external editor) workflow. The active
value is read from [`Class.Studio.DefaultScriptSyncFileType`](../classes/Studio.md). Defaults to
[`Enum.DefaultScriptSyncFileType.Luau`](DefaultScriptSyncFileType.md).

## Items

- **Lua** (value 0) — Script files are synced to the filesystem with a `.lua` extension.
- **Luau** (value 1) — Script files are synced to the filesystem with a `.luau` extension.
