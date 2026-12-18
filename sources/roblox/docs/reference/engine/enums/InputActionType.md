---
title: "InputActionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InputActionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InputActionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InputActionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e99ecc198a716e75b00b166ff6778dd5b6dc2fb09c22c22a996ee95c22907891
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputActionType

This enum is used by [`Class.InputAction.Type`](../classes/InputAction.md) to determine which input data
type the [`Class.InputAction`](../classes/InputAction.md) will receive.

- **Kind:** enum

## Description

This enum is used by [`Class.InputAction.Type`](../classes/InputAction.md) to determine which input data
type the [`Class.InputAction`](../classes/InputAction.md) will receive.

## Items

- **Bool** (value 0) — The [`Class.InputAction`](../classes/InputAction.md) will receive boolean values from button inputs, for example `true`/`false` on press/release from inputs such as [`Enum.KeyCode.ButtonA`](KeyCode.md) or [`Enum.KeyCode.E`](KeyCode.md). This setting also exposes the [`UIButton`](../classes/InputBinding.md) property on child [`InputBindings`](../classes/InputBinding.md), allowing you to easily hook up press or release of a [`Class.GuiButton`](../classes/GuiButton.md) for the action.
- **Direction1D** (value 1) — The [`Class.InputAction`](../classes/InputAction.md) will receive numerical values, generally from analog gamepad triggers such as [`Enum.KeyCode.ButtonL2`](KeyCode.md) or [`Enum.KeyCode.ButtonR2`](KeyCode.md). This setting also exposes the [`Up`](../classes/InputBinding.md) and [`Down`](../classes/InputBinding.md) properties on child [`InputBindings`](../classes/InputBinding.md), allowing for boolean inputs or "1D" inputs as composite directions for the action.
- **Direction2D** (value 2) — The [`Class.InputAction`](../classes/InputAction.md) will receive [`Datatype.Vector2`](../datatypes/Vector2.md) values, generally from thumbstick inputs such as [`Enum.KeyCode.Thumbstick1`](KeyCode.md) and [`Enum.KeyCode.Thumbstick2`](KeyCode.md). This setting also exposes the [`Up`](../classes/InputBinding.md), [`Down`](../classes/InputBinding.md), [`Left`](../classes/InputBinding.md), and [`Right`](../classes/InputBinding.md) properties on child [`InputBindings`](../classes/InputBinding.md), allowing for "2D" inputs as composite directions for the action.
- **Direction3D** (value 3) — The [`Class.InputAction`](../classes/InputAction.md) will receive [`Datatype.Vector3`](../datatypes/Vector3.md) values from inputs assigned to the [`Up`](../classes/InputBinding.md), [`Down`](../classes/InputBinding.md), [`Left`](../classes/InputBinding.md), [`Right`](../classes/InputBinding.md), [`Forward`](../classes/InputBinding.md), and/or [`Backward`](../classes/InputBinding.md) properties on child [`InputBindings`](../classes/InputBinding.md), allowing for "3D" inputs as composite directions for the action.
- **ViewportPosition** (value 4) — The [`Class.InputAction`](../classes/InputAction.md) will receive [`Datatype.Vector2`](../datatypes/Vector2.md) values representing the absolute pixel (**X**, **Y**) coordinates of a pointer input in the viewport.
