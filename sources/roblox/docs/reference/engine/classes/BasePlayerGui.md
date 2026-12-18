---
title: "BasePlayerGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BasePlayerGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BasePlayerGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BasePlayerGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 455883988efbde26017f4dbad494997ab126a7d021a2628634e600ae3926d1f8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BasePlayerGui

`BasePlayerGui` is an abstract class which the GUI drawing storage classes
inherit from.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** CoreGui, PlayerGui, StarterGui

## Description

`BasePlayerGui` is an abstract class that all GUI drawing storage classes
inherit from.

## Methods

### BasePlayerGui:GetGuiObjectsAtPosition

Returns a list of all [`Class.GuiObject`](GuiObject.md) instances occupying the given

Takes a screen position and returns a list of all the [`Class.GuiObject`](GuiObject.md)
instances which are occupying that screen position, sorted in the order
they appear on screen from top to bottom as the first and last index,
respectively. The main use case is to get GUI objects under the player's
mouse or touch inputs to allow for selection or highlighting.

Since the child classes of [`Class.BasePlayerGui`](BasePlayerGui.md) inherit this function, it
can be fired by container classes such as [`Class.PlayerGui`](PlayerGui.md) and
[`Class.StarterGui`](StarterGui.md).

- **Code samples:** selecting-guis-at-a-position
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `x` (`int`) — The **X** position on the screen relative to the top-left corner after the GUI inset is applied (see [`Class.GuiService:GetGuiInset()`](GuiService.md)).
- `y` (`int`) — The **Y** position on the screen relative to the top-left corner after the GUI inset is applied (see [`Class.GuiService:GetGuiInset()`](GuiService.md)).

**Returns**

- `Instances` — A table of the [`Class.GuiObject`](GuiObject.md) instances that occupy the given screen space.
