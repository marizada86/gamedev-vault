---
title: "ArcHandles"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ArcHandles.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ArcHandles.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ArcHandles
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 486733bcdddc9ee17a42715b3d1437429703a62ae3b1d44c784e18460d35c463
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ArcHandles

The [`Class.ArcHandles`](ArcHandles.md) object places 3D arc handles around any 3D object that
its [`Adornee`](PartAdornment.md) is set to.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandlesBase

## Description

The **ArcHandles** object places 3D arc handles around any 3D object that its
[`Adornee`](PartAdornment.md) is set to. For handles to be
interactive, it must be parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md).

*[image not included: ArcHandles example]*

## Properties

### ArcHandles.Axes

Sets the current Axes ArcHandles will show.

Sets the current Axes ArcHandles will show.

- **Type:** `Axes`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI, Input

## Events

### ArcHandles.MouseButton1Down

Fired when the left mouse button goes down on one of the GUI handles.

Fired when the left mouse button goes down on one of the GUI handles.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `axis` (`Axis`) — The [`Enum.Axis`](../enums/Axis.md) (`X`, `Y`, or `Z`) of the arc handle on which the left mouse button was pressed.

### ArcHandles.MouseButton1Up

Fired when the left mouse button is released on one of the GUI handles.

Fired when the left mouse button is released on one of the GUI handles.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `axis` (`Axis`) — The [`Enum.Axis`](../enums/Axis.md) (`X`, `Y`, or `Z`) of the arc handle on which the left mouse button was released.

### ArcHandles.MouseDrag

Fired when the mouse moves while the MouseButton1Down event has fired, but
the left mouse button has not been released yet.

Fired when the mouse moves while the MouseButton1Down event has fired, but
the left mouse button has not been released yet.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `axis` (`Axis`) — The [`Enum.Axis`](../enums/Axis.md) (`X`, `Y`, or `Z`) of the arc handle being dragged.
- `relativeAngle` (`float`) — The angle, in radians, that the handle has rotated around its axis relative to the start of the drag.
- `deltaRadius` (`float`) — The change in radius (the cursor's distance from the handle's center) relative to the start of the drag.

### ArcHandles.MouseEnter

Fired when a mouse "enters" the GUI handle.

Fired when a mouse "enters" the GUI handle.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `axis` (`Axis`) — The [`Enum.Axis`](../enums/Axis.md) (`X`, `Y`, or `Z`) of the arc handle the mouse entered.

### ArcHandles.MouseLeave

Fired when the mouse leaves the GUI handle.

Fired when the mouse leaves the GUI handle.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `axis` (`Axis`) — The [`Enum.Axis`](../enums/Axis.md) (`X`, `Y`, or `Z`) of the arc handle the mouse left.
