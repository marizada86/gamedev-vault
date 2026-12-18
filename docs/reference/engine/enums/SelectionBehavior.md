---
title: "SelectionBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SelectionBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SelectionBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SelectionBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e9e2cba39218bb9fb9f9fb72175ba889919c0651c31a02fc011e541f26c0f6f2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelectionBehavior

Customization options for gamepad selection when
[`Class.GuiBase2d.SelectionGroup`](../classes/GuiBase2d.md) is true.

- **Kind:** enum

## Description

Customization options for gamepad selection when
[`Class.GuiBase2d.SelectionGroup`](../classes/GuiBase2d.md) is true.

## Items

- **Escape** (value 0) — Prioritizes GuiObjects within the same SelectionGroup but allows the selection to move to other outside GuiObjects if no suitable button is found.
- **Stop** (value 1) — Constrains gamepad selection to the SelectionGroup.
