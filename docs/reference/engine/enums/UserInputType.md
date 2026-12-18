---
title: "UserInputType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UserInputType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UserInputType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UserInputType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03c555412d8495bf4e6d1a2999803b6a8a401a94db6da32cd3a6899766aac691
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserInputType

Describes the type of a user input event.

- **Kind:** enum

## Description

The **UserInputType** enum describes the kind of input being performed (mouse,
keyboard, gamepad, touch, etc). This enum is used by the
[`Class.InputObject.UserInputType`](../classes/InputObject.md) property of the same name, as well as
various [`Class.UserInputService`](../classes/UserInputService.md) and [`Class.GuiObject`](../classes/GuiObject.md) events.

## Items

- **MouseButton1** (value 0) — The left mouse button.
- **MouseButton2** (value 1) — The right mouse button.
- **MouseButton3** (value 2) — The middle mouse button.
- **MouseWheel** (value 3) — The mouse wheel.
- **MouseMovement** (value 4) — Movement of the mouse. Fires changed events each time the player's cursor position changes and when the move enters/leaves the game window.
- **Touch** (value 7) — A tap on the screen from a mobile device.
- **Keyboard** (value 8) — Key press on a keyboard.
- **Focus** (value 9) — The client regaining focus of the Roblox window.
- **Accelerometer** (value 10) — The accelerometer of a mobile device.
- **Gyro** (value 11) — The Gyroscope of a mobile device.
- **Gamepad1** (value 12) — Input from the 1st plugged in Gamepad.
- **Gamepad2** (value 13) — Input from the 2nd plugged in Gamepad.
- **Gamepad3** (value 14) — Input from the 3rd plugged in Gamepad.
- **Gamepad4** (value 15) — Input from the 4th plugged in Gamepad.
- **Gamepad5** (value 16) — Input from the 5th plugged in Gamepad.
- **Gamepad6** (value 17) — Input from the 6th plugged in Gamepad.
- **Gamepad7** (value 18) — Input from the 7th plugged in Gamepad.
- **Gamepad8** (value 19) — Input from the 8th plugged in Gamepad.
- **TextInput** (value 20) — Input of Text into a text-based [`Class.GuiObject`](../classes/GuiObject.md). Normally this is only a [`Class.TextBox`](../classes/TextBox.md).
- **InputMethod** (value 21) — Text input from an input method editor (IME). [`InputObjects`](../classes/InputObject.md) with this type aren't currently fired.
- **None** (value 22) — Unknown UserInputType.
