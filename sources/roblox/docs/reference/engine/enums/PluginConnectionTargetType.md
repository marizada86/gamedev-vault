---
title: "PluginConnectionTargetType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PluginConnectionTargetType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PluginConnectionTargetType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PluginConnectionTargetType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 79dca6b0f8c0b96ef26d6b77b459d2a63a925695cd1e6f0b8a5688808148cce2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginConnectionTargetType

Describes the data model type that the remote end of a
[`Class.PluginConnection`](../classes/PluginConnection.md) runs in.

- **Kind:** enum

## Description

An enum describing the possible relationships a target data model of a
[`Class.PluginConnection`](../classes/PluginConnection.md) can have to the current data model.

## Items

- **Edit** (value 0) — The target data model is an edit-session data model which spawned this test data model.
- **Test** (value 1) — The target data model is a test (simulation/playtest) data model spawned from this edit data model.
