---
title: "GuiState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GuiState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GuiState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GuiState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 301001cb2f59377f1c399ab532cac5ecd59bc991bd1dcace50ca3492cb8bb34a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GuiState

Describes the current interaction state of a [`Class.GuiObject`](../classes/GuiObject.md).

- **Kind:** enum

## Description

Describes the current input state of a [`Class.GuiObject`](../classes/GuiObject.md), as reported by its
read-only [`Class.GuiObject.GuiState`](../classes/GuiObject.md) property. The engine sets this value
automatically based on user input; it cannot be set from scripts. The value
defaults to [`Enum.GuiState.Idle`](GuiState.md) when the object is not being interacted with.

## Items

- **Idle** (value 0) — The GuiObject is idle — neither hovered nor pressed.
- **Hover** (value 1) — The GUI is being hovered over by the user.
- **Press** (value 2) — The GUI is being pressed/held down by the user.
- **NonInteractable** (value 3) — The GUI cannot be interacted with and therefore has no states.
