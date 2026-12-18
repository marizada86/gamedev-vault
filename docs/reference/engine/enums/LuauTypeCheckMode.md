---
title: "LuauTypeCheckMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/LuauTypeCheckMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/LuauTypeCheckMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/LuauTypeCheckMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e82df0264fd33e31fd26fdbde1adbf3bc151696599900a3bc7964b1487d93e27
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LuauTypeCheckMode

The Luau type checking mode for scripts in the experience.

- **Kind:** enum

## Description

Determines how strictly the Luau type checker analyzes scripts in the
experience. This enum is used by [`Class.Workspace.LuauTypeCheckMode`](../classes/Workspace.md).

## Items

- **Default** (value 0) — Uses the engine-default type checking mode.
- **NoCheck** (value 1) — Scripts are not type-checked.
- **Nonstrict** (value 2) — Scripts are type-checked in nonstrict mode.
- **Strict** (value 3) — Scripts are type-checked in strict mode.
