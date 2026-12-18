---
title: "ReplicateInstanceDestroySetting"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ReplicateInstanceDestroySetting.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ReplicateInstanceDestroySetting.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ReplicateInstanceDestroySetting
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2cc080193145ff1b67eea80de19f7c7226af5e6f806d84cd976b6919410d1e64
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReplicateInstanceDestroySetting

Controls how `Instance:Destroy()` calls are replicated from server to clients.

- **Kind:** enum

## Description

This enum has no effect. The `Workspace` property that used it has been
removed, and `Instance:Destroy()` calls on the server are always replicated to
clients.

## Items

- **Default** (value 0) — Uses the engine-default instance destroy replication behavior.
- **Disabled** (value 1) — Uses legacy instance destroy replication behavior.
- **Enabled** (value 2) — Uses improved instance destroy replication behavior.
