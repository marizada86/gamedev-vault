---
title: "ModifierKey"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ModifierKey.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ModifierKey.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ModifierKey
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 64dd8ea1ad8f30c06e6b994bc6137e4be407ca8222f1e3c4fade1dea330c8cda
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ModifierKey

Identifies a keyboard modifier key for use with
[`Class.InputObject:IsModifierKeyDown()`](../classes/InputObject.md).

- **Kind:** enum

## Description

Identifies keyboard modifier keys. Pass a value to
[`Class.InputObject:IsModifierKeyDown()`](../classes/InputObject.md) to test whether that modifier is held
during an input event. Left and right physical variants map to the same value
(for example, both Shift keys report as [`Enum.ModifierKey.Shift`](ModifierKey.md)).

## Items

- **Shift** (value 0) — The Shift key (left or right Shift key).
- **Ctrl** (value 1) — The Control key (left or right Ctrl key).
- **Alt** (value 2) — The Alt key (left or right Alt/Option key).
- **Meta** (value 3) — The Meta key (the Windows key on Windows, or the Command key on macOS).
