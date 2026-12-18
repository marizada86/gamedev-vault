---
title: "GuiNavigationDirection"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GuiNavigationDirection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GuiNavigationDirection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GuiNavigationDirection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c34bb14648a3d1cf099b042374856d5787a67621e10ab26c97a0081b45d67551
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GuiNavigationDirection

The possible ways in which the gui navigation can be moved.

- **Kind:** enum

## Description

Used to denote how the gui navigation selection changes. Currently only used
in the parameter of `GuiObject.SelectionGained` and `GuiObject.SelectionLost`.

## Items

- **None** (value 0) — No direction. Used when no direction applies to the selection changing (e.g. if modified by a script).
- **Up** (value 1) — The up direction (negative `Y` in the viewport) in directional navigation.
- **Down** (value 2) — The down direction (positive `Y` in the viewport) in directional navigation.
- **Left** (value 3) — The down direction (negative `X` in the viewport) in directional navigation.
- **Right** (value 4) — The right direction (positive `X` in the viewport) in directional navigation.
- **Forward** (value 5) — The forward direction in sequential navigation.
- **Backward** (value 6) — The backward direction in sequential navigation.
