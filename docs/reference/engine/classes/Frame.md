---
title: "Frame"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Frame.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Frame.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Frame
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ed12f1097ebad2533da7b5ba60fbce2e585b3c05d74f5b6e74ae5bf5f7785ea7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Frame

A [`Class.GuiObject`](GuiObject.md) that renders as a plain rectangle, generally used as a
container.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject

## Description

[`Class.Frame`](Frame.md) is a [`Class.GuiObject`](GuiObject.md) that acts as a container for other
[`GuiObjects`](GuiObject.md). You can use it for UI that either displays on a
user's [screen](../../../ui/on-screen-containers.md) or on a
[surface](../../../ui/in-experience-containers.md) within the experience.

*[image not included]*

[`Frames`](Frame.md) are ideal containers for responsive layouts such as
[list and flex layouts](../../../ui/list-flex-layouts.md), allowing you to
change the size of the frame and dynamically adjust how layout items fit
within it. [`Frames`](Frame.md) are also core [`GuiObjects`](GuiObject.md), so
you can customize properties such as
[`BackgroundColor3`](GuiObject.md),
[`Transparency`](GuiObject.md), apply a
[background gradient](../../../ui/appearance-modifiers.md#gradient) or
[border](../../../ui/appearance-modifiers.md#stroke), and more.

## Properties

### Frame.Style

Sets what the frame looks like from a selection of pre-determined styles.

Sets what the frame looks like from a selection of pre-determined styles.
See [`Enum.FrameStyle`](../enums/FrameStyle.md) for a description of each style.

- **Type:** `FrameStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
