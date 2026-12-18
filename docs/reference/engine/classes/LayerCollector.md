---
title: "LayerCollector"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/LayerCollector.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/LayerCollector.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/LayerCollector
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 40cb871235e052431f776b8ca0b00c4ca5e2a5a7847377693a74516324d0c723
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LayerCollector

The base class of 2D UI containers which render [`GuiObjects`](GuiObject.md)
in layers.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase2d
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** BillboardGui, PluginGui, ScreenGui, SurfaceGuiBase

## Description

**LayerCollector** is the base class of 2D UI containers which render
[`Class.GuiObject`](GuiObject.md) descendants, such as [`Class.ScreenGui`](ScreenGui.md).

For performance improvements, the appearance of a [`Class.LayerCollector`](LayerCollector.md) is
cached until one of the following events occurs:

- A descendant is added to or removed from it.
- A property of a descendant changes.
- A property of the [`Class.LayerCollector`](LayerCollector.md) itself changes.

## Properties

### LayerCollector.Enabled

Toggles the visibility of this [`Class.LayerCollector`](LayerCollector.md).

Toggles the visibility of this [`Class.LayerCollector`](LayerCollector.md). When `false`, the
UI contents will not render, process user input, or update in response to
changes.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### LayerCollector.ResetOnSpawn

Determines if the [`Class.LayerCollector`](LayerCollector.md) resets (deletes itself and
re-clones into the player's [`Class.PlayerGui`](PlayerGui.md)) every time the player's
character respawns.

When set to `false` and this [`Class.LayerCollector`](LayerCollector.md) is a direct child of
[`Class.StarterGui`](StarterGui.md), it will only be cloned into each player's
[`Class.PlayerGui`](PlayerGui.md) once and it will not be deleted when the player's
character respawns.

When set to `true` (default), or if this [`Class.LayerCollector`](LayerCollector.md) is an
**indirect** descendant of [`Class.StarterGui`](StarterGui.md), it will be cloned into each
player's [`Class.PlayerGui`](PlayerGui.md) when their character respawns, and it will
delete itself when the player's character respawns again.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### LayerCollector.ZIndexBehavior

Controls how [`Class.GuiObject.ZIndex`](GuiObject.md) behaves on all descendants of this
[`Class.LayerCollector`](LayerCollector.md).

Controls how [`Class.GuiObject.ZIndex`](GuiObject.md) behaves on all descendants of this
[`Class.LayerCollector`](LayerCollector.md).

With [`Enum.ZIndexBehavior.Sibling`](../enums/ZIndexBehavior.md) (default), children always render above
their parents, and the [`ZIndex`](GuiObject.md) is used to decide
the order in which children of a single UI object will render over each
other.

[`Enum.ZIndexBehavior.Global`](../enums/ZIndexBehavior.md) sorts all descendants according to the
[`ZIndex`](GuiObject.md), then breaks ties using the hierarchy
order. As a result, descendants of a [`Class.GuiObject`](GuiObject.md) need to have a
[`ZIndex`](GuiObject.md) value that's at least as high as the
parent, or they will render underneath their parent.

- **Type:** `ZIndexBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### LayerCollector:GetLayoutNodeTree

- **Tags:** Deprecated
- **Deprecated:** This method should not be used for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Dictionary`
