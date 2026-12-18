---
title: "UserInputState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UserInputState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UserInputState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UserInputState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cc770a8faed0af7d7610dc23d6c6e0aec631ddb4a2c64025bb3f4852398d1522
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserInputState

This enum describes the state of an input that is currently or was recently
performed.

- **Kind:** enum

## Description

The `UserInputState` enum describes the state of an input that is currently or
was recently performed. It is used by the [`Class.InputObject.UserInputState`](../classes/InputObject.md)
property of the same name, as well as various [`Class.UserInputService`](../classes/UserInputService.md) and
[`Class.GuiObject`](../classes/GuiObject.md) events.

Depending on the [`Enum.UserInputType`](UserInputType.md), input may follow states differently:

- Simple button and key presses generally follow a simple `Begin` to `End`
  flow. Analog gamepad trigger buttons are similar to button presses but will
  use `Change` as the trigger pressure changes.
- Mouse movement generally follows `Begin` (mouse-over) to `Change` (mouse
  movement) to `End` (mouse-leave).
- Touch input behaves somewhat similarly to mouse movement. `Begin` and `End`
  occur when the user starts or ends touching the screen, respectively. The
  same [`Class.InputObject`](../classes/InputObject.md) is used for the same touch point.
- Gamepad thumbstick controls will cause `Change` to occur each frame the
  position changes.

## Items

- **Begin** (value 0) — Occurs when an [`Class.InputObject`](../classes/InputObject.md) starts to interact with the experience. For example, a mouse button down, a key down, or when the player begins touching the screen.
- **Change** (value 1) — Occurs each frame an [`Class.InputObject`](../classes/InputObject.md) has already begun interacting with the experience and part of its state is changing. For example, movement of the mouse position, a gamepad thumbstick movement, an analog gamepad trigger button change, or screen touch point change.
- **End** (value 2) — Occurs when an [`Class.InputObject`](../classes/InputObject.md) finishes interacting with the experience. For example, a mouse button up, a key up, or when the player stops touching the screen.
- **Cancel** (value 3) — A special circumstance state that indicates this input is no longer relevant, particularly with [`Class.ContextActionService`](../classes/ContextActionService.md). For example, binding two action-handling functions will cause the first to `Cancel` if an input was already in-progress when the second was bound.
- **None** (value 4) — A state that should never be seen in an experience; essentially just marks the end of the enum.
