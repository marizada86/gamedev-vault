---
title: "InputSink"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InputSink.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InputSink.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InputSink
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c374306320d851baf54c0a7085f8af26d9532a833777f4ca940b89119149a543
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputSink

Controls how a [`Class.GuiObject`](../classes/GuiObject.md) or [`Class.GuiButton`](../classes/GuiButton.md) absorbs pointer and
activation input events relative to GUI elements beneath it.

- **Kind:** enum

## Description

Controls how a [`Class.GuiObject`](../classes/GuiObject.md) or [`Class.GuiButton`](../classes/GuiButton.md) absorbs pointer and
activation input events relative to GUI elements layered beneath it. Use this
enum with the [`Class.GuiObject.InputSink`](../classes/GuiObject.md) property, which defaults to
[`Enum.InputSink.None`](InputSink.md) on [`Class.GuiObject`](../classes/GuiObject.md) and [`Enum.InputSink.Activate`](InputSink.md) on
[`Class.GuiButton`](../classes/GuiButton.md).

## Items

- **None** (value 0) — The element does not sink any input events; pointer and activation events pass through to elements beneath it.
- **Activate** (value 1) — The element sinks activation input (button presses and taps) but allows hover, `MouseEnter`, and `MouseLeave` events to pass through to elements beneath it.
- **All** (value 100) — The element sinks all input events, preventing them from reaching any GUI element beneath it.
