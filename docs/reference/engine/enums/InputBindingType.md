---
title: "InputBindingType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InputBindingType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InputBindingType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InputBindingType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 67ff60314c81807483b839a3661cf39164763b07e9a8d2759c6272108b97aded
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputBindingType

This enum is used by [`Class.InputBinding.Type`](../classes/InputBinding.md) to determine whether the
binding responds to hardware input or is driven programmatically.

- **Kind:** enum

## Description

This enum is used by [`Class.InputBinding.Type`](../classes/InputBinding.md) to determine whether the
[`Class.InputBinding`](../classes/InputBinding.md) responds to hardware input devices or is driven
programmatically via [`Class.InputBinding:Fire()`](../classes/InputBinding.md).

## Items

- **Automatic** (value 0) — The [`Class.InputBinding`](../classes/InputBinding.md) responds to physical input devices (keyboard, mouse, gamepad, touch) based on its [`KeyCode`](../classes/InputBinding.md) or composite direction properties. This is the default.
- **Scriptable** (value 1) — The [`Class.InputBinding`](../classes/InputBinding.md) ignores hardware input and instead receives state updates exclusively through the [`Class.InputBinding:Fire()`](../classes/InputBinding.md) method.
