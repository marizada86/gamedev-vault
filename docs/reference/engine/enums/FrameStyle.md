---
title: "FrameStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FrameStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FrameStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FrameStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 16e9892fd79266f6a7e09cf324a066bae67a0525b90c40faad54babf23a79cb7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FrameStyle

Used to set the style of a [`Class.Frame`](../classes/Frame.md).

- **Kind:** enum

## Description

The **FrameStyle** enum is used to set the style of a [`Class.Frame`](../classes/Frame.md).

## Items

- **Custom** (value 0) — Uses the frame's [`Class.GuiObject.BackgroundColor3`](../classes/GuiObject.md), [`Class.GuiObject.BorderColor3`](../classes/GuiObject.md), and [`Class.GuiObject.BackgroundTransparency`](../classes/GuiObject.md) properties to determine the frame's appearance. It has no padding; elements with the position `Datatype.UDim2.new(0, 0, 0, 0)` will appear at the frame's top-left corner.
- **ChatBlue** (value 1) — Causes the frame to appear similar to a [`Class.Dialog`](../classes/Dialog.md) with its [`Tone`](../classes/Dialog.md) property set to [`Enum.DialogTone.Neutral`](DialogTone.md). Like **ChatGreen** and **ChatRed**, this has a padding of fifteen pixels on all sides.
- **RobloxSquare** (value 2) — Causes the frame to appear as a translucent dark gray rectangle with a padding of five pixels on all sides.
- **RobloxRound** (value 3) — Causes the frame to appear as a translucent dark gray rectangle with rounded edges. Like **RobloxSquare**, this has a padding of five pixels on all sides.
- **ChatGreen** (value 4) — Causes the frame to appear similar to a [`Class.Dialog`](../classes/Dialog.md) with its [`Tone`](../classes/Dialog.md) property set to [`Enum.DialogTone.Friendly`](DialogTone.md). Like **ChatBlue** and **ChatRed**, this has a padding of fifteen pixels on all sides.
- **ChatRed** (value 5) — Causes the frame to appear similar to a [`Class.Dialog`](../classes/Dialog.md) with its [`Tone`](../classes/Dialog.md) property set to [`Enum.DialogTone.Enemy`](DialogTone.md). Like **ChatBlue** and **ChatGreen**, this has a padding of fifteen pixels on all sides.
- **DropShadow** (value 6) — Causes the frame to appear as a translucent gray rectangle with blurred sides. The blur is more apparent on the bottom edge. It has a padding of eight pixels on all sides.
