---
title: "ClickDetector"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ClickDetector.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ClickDetector.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ClickDetector
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5772aadd5c821e728ad174765591e5e18d01425d303ea11c42c9e2467aafb9b7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ClickDetector

An object that provides user input on in-experience [`BaseParts`](BasePart.md)
and [`Models`](Model.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** ClickDetector-Example, Part-Anchored-Toggle
- **Descendants:** DragDetector

## Description

`ClickDetector` allows [`Scripts`](Script.md) and
[`LocalScripts`](LocalScript.md) to receive pointer input on 3D objects
through their [`MouseClick`](ClickDetector.md) event. They work
when parented to [`Class.BasePart`](BasePart.md), [`Class.Model`](Model.md), or [`Class.Folder`](Folder.md) objects.
They detect basic mouse events: enter, leave, left click and right click.
Touch input on [`TouchEnabled`](UserInputService.md) devices also
fires click events.

The default control scripts bind [`ButtonR2`](../enums/KeyCode.md) to interact with
[`ClickDetectors`](ClickDetector.md) using
[`Class.ContextActionService:BindActivate()`](ContextActionService.md), which can also be used to
override this. When using gamepads, the center dot triggers
[`MouseHoverEnter`](ClickDetector.md) and
[`MouseHoverLeave`](ClickDetector.md). The bound activation
button fires [`MouseClick`](ClickDetector.md).

[`MaxActivationDistance`](ClickDetector.md) can be used
to limit the distance a player may be from a click detector before it is no
longer clickable.

[`Class.ClickDetector`](ClickDetector.md) events fire on both the client and the server. Since a
[`Class.LocalScript`](LocalScript.md) will only run if it descends from a [`Class.Player`](Player.md) or
player [`Character`](Player.md), it's usually not useful to put a
[`Class.LocalScript`](LocalScript.md) inside a [`Class.ClickDetector`](ClickDetector.md), since the script won't run
or the object won't be clickable. If you need a [`Class.LocalScript`](LocalScript.md) to detect
[`Class.ClickDetector`](ClickDetector.md) events, [`Class.StarterPlayerScripts`](StarterPlayerScripts.md) may be a better
place instead.

###### Input Priority

If multiple [`ClickDetectors`](ClickDetector.md) may detect user input, only
the deepest will fire events. If two [`ClickDetectors`](ClickDetector.md) are
siblings, the first will take priority.

If an action bound with [`Class.ContextActionService`](ContextActionService.md) uses the same input as a
[`Class.ClickDetector`](ClickDetector.md), the action bound with [`Class.ContextActionService`](ContextActionService.md) will
take priority over the click detector's events.

[`Class.UserInputService.InputBegan`](UserInputService.md) will fire before [`Class.ClickDetector`](ClickDetector.md)
events.

## Properties

### ClickDetector.CursorIcon

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md).

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md). If this property is
left blank, the detector will use the default icon.

To change the cursor icon, set this property to the asset ID of the image
you'd like to use.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### ClickDetector.CursorIconContent

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md). Only supports asset
URIs.

Sets the cursor icon to display when the mouse is hovered over the parent
of this [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md). If this property is
left blank, the detector will use the default icon.

To change the cursor icon, set this property to the asset ID of the image
you'd like to use. Only asset URIs are supported for this property.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### ClickDetector.MaxActivationDistance

Maximum distance between a character and the [`Class.ClickDetector`](ClickDetector.md) or
[`Class.DragDetector`](DragDetector.md) for the player to be able to interact with it.

This property controls the maximum distance, in studs, between a
[`Character`](Player.md) and the [`Class.ClickDetector`](ClickDetector.md) or
[`Class.DragDetector`](DragDetector.md) for the player to be able to interact with it. For
instance, a character within 10 studs of a [`Class.ClickDetector`](ClickDetector.md) or
[`Class.DragDetector`](DragDetector.md) with a max activation distance of 5 would not be able
to use the detector because they are out of range.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

## Events

### ClickDetector.MouseClick

Fires when a player interacts with the parent of a [`Class.ClickDetector`](ClickDetector.md)
or [`Class.DragDetector`](DragDetector.md).

This event fires from either a [`Class.Script`](Script.md) or [`Class.LocalScript`](LocalScript.md) when
a player interacts with a [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md)
via the following inputs:

- On platforms with a mouse, when the player left mouse clicks.
- On [`TouchEnabled`](UserInputService.md) platforms, when
  the player taps.
- On [`GamepadEnabled`](UserInputService.md) platforms,
  when the center dot is over the same model and the **A** button is
  pressed and released.

Note that the player's [`Character`](Player.md) must be within
the [`MaxActivationDistance`](ClickDetector.md) of
the detector.

- **security:** None
- **capabilities:** Input

**Parameters**

- `playerWhoClicked` (`Player`) — The [`Class.Player`](Player.md) who clicked on the parent of a [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md).

### ClickDetector.mouseClick

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.ClickDetector.MouseClick`](ClickDetector.md),
which should be used instead.
- **security:** None
- **capabilities:** Input

**Parameters**

- `playerWhoClicked` (`Player`)

### ClickDetector.MouseHoverEnter

Fires when the parent of a [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md)
is hovered over by a player.

This event fires from either a [`Class.Script`](Script.md) or [`Class.LocalScript`](LocalScript.md) when
the parent of a [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md) is hovered
over by a player. This does not entail explicit interaction with the
detector, for which you can listen to either
[`MouseClick`](ClickDetector.md) and
[`RightMouseClick`](ClickDetector.md) events.

Due to the nature of user input, you should not depend on all
[`MouseHoverEnter`](ClickDetector.md) events firing a
corresponding [`MouseHoverLeave`](ClickDetector.md) event.

- **Code samples:** ClickDetector-MouseHoverLeave1
- **security:** None
- **capabilities:** Input

**Parameters**

- `playerWhoHovered` (`Player`) — The [`Class.Player`](Player.md) who started hovering over the parent of a [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md).

### ClickDetector.MouseHoverLeave

Fires when a player's cursor hovers off the parent of a
[`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md).

This event fires from either a [`Class.Script`](Script.md) or [`Class.LocalScript`](LocalScript.md) when
a player's cursor hovers off the parent of a [`Class.ClickDetector`](ClickDetector.md) or
[`Class.DragDetector`](DragDetector.md). This does not entail explicit interaction with the
detector, for which you can listen to either
[`MouseClick`](ClickDetector.md) and
[`RightMouseClick`](ClickDetector.md) events.

Due to the nature of user input, you should not depend on all
[`MouseHoverLeave`](ClickDetector.md) events firing after
a corresponding [`MouseHoverEnter`](ClickDetector.md)
event.

- **Code samples:** ClickDetector-MouseHoverLeave1
- **security:** None
- **capabilities:** Input

**Parameters**

- `playerWhoHovered` (`Player`) — The [`Class.Player`](Player.md) whose cursor hovered off the parent of a [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md).

### ClickDetector.RightMouseClick

Fires when a player right clicks their mouse cursor on a
[`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md).

This event fires from either a [`Class.Script`](Script.md) or [`Class.LocalScript`](LocalScript.md) when
a player right clicks their mouse cursor on a [`Class.ClickDetector`](ClickDetector.md) or
[`Class.DragDetector`](DragDetector.md). Note that the player's
[`Character`](Player.md) must be within the
[`MaxActivationDistance`](ClickDetector.md) of the
detector.

- **security:** None
- **capabilities:** Input

**Parameters**

- `playerWhoClicked` (`Player`) — The [`Class.Player`](Player.md) who right clicked their mouse cursor on the parent of a [`Class.ClickDetector`](ClickDetector.md) or [`Class.DragDetector`](DragDetector.md).
