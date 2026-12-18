---
title: "PlayerGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PlayerGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PlayerGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PlayerGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e8ad1df7c62ca930b57cf05b74b90f203021124952145c5e7fb66e585bb68ff
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerGui

A container that holds a player's UI.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BasePlayerGui
- **Tags:** NotCreatable, PlayerReplicated
- **Code samples:** PlayerGui-Overview

## Description

The `PlayerGui` container stores objects that create the player's GUI. If a
[`Class.ScreenGui`](ScreenGui.md) is a descendant of `PlayerGui`, any [`Class.GuiObject`](GuiObject.md) inside
that [`Class.ScreenGui`](ScreenGui.md) displays on the player's screen. Any
[`Class.LocalScript`](LocalScript.md) will also run if it is inserted into a `PlayerGui`.

When a player first joins the experience, their `PlayerGui` is automatically
inserted into their [`Class.Player`](Player.md) object. When the player's
[`Class.Player.Character`](Player.md) spawns for the first time, all of the contents of
[`Class.StarterGui`](StarterGui.md) are automatically copied into the player's `PlayerGui`. If
[`Class.StarterGui.ResetPlayerGuiOnSpawn`](StarterGui.md) is set to `true`, all the contents of
a player's `PlayerGui` are cleared and replaced with the contents of
[`Class.StarterGui`](StarterGui.md) every time the player's character respawns.

Note that if [`Class.Players.CharacterAutoLoads`](Players.md) is set to `false`, the
character won't spawn and [`Class.StarterGui`](StarterGui.md) contents won't copy over until
[`Class.Player:LoadCharacterAsync()`](Player.md) is called.

If you need to control a player's UI container during playtime, for example to
show/hide a specific [`Class.ScreenGui`](ScreenGui.md) or any of its children, access it as
follows from a [`Class.LocalScript`](LocalScript.md):

## Properties

### PlayerGui.CurrentScreenOrientation

Describes the player's current screen orientation.

Describes the player's current screen orientation as an
[`Enum.ScreenOrientation`](../enums/ScreenOrientation.md) value. Unlike the writable
[`Class.PlayerGui.ScreenOrientation`](PlayerGui.md) property, which requests a _preferred_
orientation mode, [`Class.PlayerGui.CurrentScreenOrientation`](PlayerGui.md) is read-only
and reports the orientation the device is actually displaying, updating as
the player physically rotates a mobile device.

- **Type:** `ScreenOrientation`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### PlayerGui.ScreenOrientation

Sets the preferred screen orientation mode for this player, if on a mobile
device.

Sets the preferred screen orientation mode for this player when on a
mobile device, expressed as an [`Enum.ScreenOrientation`](../enums/ScreenOrientation.md) value. Changing it
requests that the device lock to, or follow, a particular orientation (for
example [`Portrait`](../enums/ScreenOrientation.md) or
[`LandscapeSensor`](../enums/ScreenOrientation.md)). The orientation the device is
actually displaying is reported separately by the read-only
[`Class.PlayerGui.CurrentScreenOrientation`](PlayerGui.md) property. This property
defaults to [`LandscapeSensor`](../enums/ScreenOrientation.md).

- **Type:** `ScreenOrientation`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### PlayerGui.SelectionImageObject

Overrides the default selection adornment used for gamepads.

Overrides the default selection adornment used for gamepads. For best
results, this should point to a [`Class.GuiObject`](GuiObject.md).

- **Type:** `GuiObject`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### PlayerGui:GetTopbarTransparency

Returns the transparency of the Topbar.

Returns the current transparency of the topbar [`Class.CoreGui`](CoreGui.md), a value in
the range `[0, 1]` where `0` is completely opaque and `1` is completely
transparent. This is the value previously assigned with
[`Class.PlayerGui:SetTopbarTransparency()`](PlayerGui.md), and it defaults to `0.5`. This
method can only be called from a [`Class.LocalScript`](LocalScript.md); calling it from a
server script raises an error.

- **Tags:** Deprecated
- **Code samples:** PlayerGui-GetTopbarTransparency1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `float` — The current topbar transparency, a number between 0 (completely opaque) and 1 (completely transparent).

### PlayerGui:SetTopbarTransparency

Sets the transparency of the top bar.

This method sets the transparency of the top bar [`Class.CoreGui`](CoreGui.md). A value
of `0` is completely opaque and a value of `1` is completely transparent.
Values outside of the range `[0, 1]` are clamped. The default transparency
of the topbar is `0.5`.

Using the [`Class.StarterGui:SetCore()`](StarterGui.md) method with the `"TopbarEnabled"`
option allows you to enable/disable the entire topbar and all of its
features (player list, health, etc). By contrast, this method only affects
how the top bar is displayed.

- **Tags:** Deprecated
- **Code samples:** PlayerGui-SetTopbarTransparency1, custom-topbar-style
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `transparency` (`float`) — A number between 0 (completely opaque) and 1 (completely transparent). Values outside this range are clamped.

**Returns**

- `()`

## Events

### PlayerGui.TopbarTransparencyChangedSignal

Fires when the transparency of the Topbar CoreGui changes.

Fires whenever the transparency of the topbar [`Class.CoreGui`](CoreGui.md) changes,
such as after a call to [`Class.PlayerGui:SetTopbarTransparency()`](PlayerGui.md). The
event passes the new transparency as its `transparency` argument, a value
in the range `[0, 1]`. It only fires when the clamped transparency differs
from the previous value, so setting the same value again does not re-fire
it.

- **Tags:** Deprecated
- **Code samples:** PlayerGui-TopbarTransparencyChangedSignal1
- **security:** None
- **capabilities:** UI

**Parameters**

- `transparency` (`float`) — The new topbar transparency after the change, a number between 0 (completely opaque) and 1 (completely transparent).
