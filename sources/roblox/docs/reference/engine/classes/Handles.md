---
title: "Handles"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Handles.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Handles.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Handles
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1e914ef5533a96df9f80497d1215308e12dbca09ff2e86e9e5b9eca3b7d336c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Handles

Places 3D handles around any object that its [`Adornee`](Handles.md)
is set to.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandlesBase

## Description

The `Handles` object places 3D handles around any object that its
[`Adornee`](Handles.md) is set to; this property must be set to a 3D
object for the handles to appear. The color can be changed and the shape of
the handles can be set to either arrows or spheres.

For handles to be interactive, they must be parented to a player's
[`Class.PlayerGui`](PlayerGui.md) or the [`Class.CoreGui`](CoreGui.md).

## Properties

### Handles.Faces

Sets which sides the GUI handles will appear.

Sets which sides the GUI handles will appear.

- **Type:** `Faces`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI, Input

### Handles.Style

Sets the GUI style of the handles.

Sets the GUI style of the handles. Currently there are only two types:
[`Resize`](../enums/HandlesStyle.md) and [`Movement`](../enums/HandlesStyle.md).

- **Type:** `HandlesStyle`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI, Input

## Events

### Handles.MouseButton1Down

Fired when the left mouse button goes down on one of the GUI handles.

Fired when the left mouse button goes down on one of the GUI handles.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `face` (`NormalId`) — The [`Enum.NormalId`](../enums/NormalId.md) of the face whose handle was pressed.

### Handles.MouseButton1Up

Fired when the left mouse button is released on one of the GUI handles.

Fired when the left mouse button is released on one of the GUI handles.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `face` (`NormalId`) — The [`Enum.NormalId`](../enums/NormalId.md) of the face whose handle was pressed when the interaction began.

### Handles.MouseDrag

Fired when the mouse moves while the MouseButton1Down event has fired, but
the left mouse button has not been released yet.

Fired when the mouse moves while the MouseButton1Down event has fired, but
the left mouse button has not been released yet.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `face` (`NormalId`) — The [`Enum.NormalId`](../enums/NormalId.md) of the face whose handle is being dragged.
- `distance` (`float`) — The signed distance, in studs, that the mouse has been dragged along the handle's axis since [`Class.Handles.MouseButton1Down`](Handles.md) fired.

### Handles.MouseEnter

Fired when a mouse "enters" the GUI handle.

Fired when a mouse "enters" the GUI handle.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `face` (`NormalId`) — The [`Enum.NormalId`](../enums/NormalId.md) of the face whose handle the mouse moved onto.

### Handles.MouseLeave

Fired when the mouse leaves the GUI handle.

Fired when the mouse leaves the GUI handle.

- **security:** None
- **capabilities:** Basic, UI, Input

**Parameters**

- `face` (`NormalId`) — The [`Enum.NormalId`](../enums/NormalId.md) of the face whose handle the mouse moved off of.
