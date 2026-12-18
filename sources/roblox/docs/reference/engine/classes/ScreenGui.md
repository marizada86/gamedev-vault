---
title: "ScreenGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ScreenGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ScreenGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ScreenGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 279147c10ee8dd6ecd533ff224844307b71e1999f79910d12fddde14535b985f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScreenGui

Primary container of on-screen 2D user interface elements.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** LayerCollector
- **Descendants:** GuiMain

## Description

[`Class.ScreenGui`](ScreenGui.md) is a storage container for 2D [`GuiObjects`](GuiObject.md)
displayed on the user's screen. A [`Class.ScreenGui`](ScreenGui.md) only shows if parented to
a player's [`Class.PlayerGui`](PlayerGui.md); parenting a [`Class.ScreenGui`](ScreenGui.md) to
[`Class.StarterGui`](StarterGui.md) ensures it clones into each player's [`Class.PlayerGui`](PlayerGui.md) when
they join the experience and their character first spawns. See
[On‑Screen UI Containers](../../../ui/on-screen-containers.md) for further
details.

*[image not included: Example ScreenGui with various GuiObject children, including a Frame, TextLabel, TextBox, and ImageButton.]*

For performance improvements, the appearance of a [`Class.ScreenGui`](ScreenGui.md) is cached
until one of the following events occurs:

- A descendant is added to or removed from it.
- A property of a descendant changes.
- A property of the [`Class.ScreenGui`](ScreenGui.md) itself changes.

If any of these events occur, the [`Class.ScreenGui`](ScreenGui.md) appearance is recomputed
on the next frame it gets rendered.

## Properties

### ScreenGui.ClipToDeviceSafeArea

Whether to clip the contents of this [`Class.ScreenGui`](ScreenGui.md) to the device's
safe area.

If this property is `true`, all [`Class.GuiObject`](GuiObject.md) descendants of the
[`Class.ScreenGui`](ScreenGui.md) will be clipped to the device's safe area (see
[`Enum.ScreenInsets`](../enums/ScreenInsets.md)). The default is `true` to maintain backwards
compatibility of UI that is intentionally hidden offscreen, such as
objects that slide into view from a screen edge when they're needed.

<img
src="../../../assets/engine-api/classes/ScreenGui/ClipToDeviceSafeArea-True.png"
width="840" alt="Mobile device showing UI button clipped by device safe
area" />

If this property is `false`, [`Class.GuiObject`](GuiObject.md) descendants will **not** be
clipped to the device's safe area and may be obscured by the camera notch
or other screen cutouts.

<img
src="../../../assets/engine-api/classes/ScreenGui/ClipToDeviceSafeArea-False.png"
width="840" alt="Mobile device showing UI button overflowing device safe
area, obscured by screen camera notch" />

Note that this property will be ignored if you set
[`ScreenInsets`](ScreenGui.md) to [`None`](../enums/ScreenInsets.md),
as doing so implies that you intentionally want to disregard the device's
safe insets.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenGui.DisplayOrder

Controls the Z-index order in which multiple [`Class.ScreenGui`](ScreenGui.md) containers
are drawn.

This property controls the Z-index order in which multiple
[`Class.ScreenGui`](ScreenGui.md) containers are drawn. Those with a higher
[`DisplayOrder`](ScreenGui.md) will be drawn on top of those
with a lower value.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenGui.IgnoreGuiInset

Determines whether the [`Class.ScreenGui`](ScreenGui.md) overflows into the range of
Roblox's core UI elements.

If this property is `false` (default),
[`ScreenInsets`](ScreenGui.md) is set to
[`CoreUISafeInsets`](../enums/ScreenInsets.md), effectively keeping its bounds below
the Roblox top bar core UI.

If this property is changed to `true` and
[`ScreenInsets`](ScreenGui.md) is currently set to
[`CoreUISafeInsets`](../enums/ScreenInsets.md),
[`ScreenInsets`](ScreenGui.md) will be set to
[`DeviceSafeInsets`](../enums/ScreenInsets.md).

See [`ScreenInsets`](ScreenGui.md) for details on how screen
insets affect the contents of a [`Class.ScreenGui`](ScreenGui.md).

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### ScreenGui.SafeAreaCompatibility

Specifies whether automatic UI compatibility transformations are applied
to descendant "fullscreen" [`GuiObjects`](GuiObject.md) on displays with
screen cutouts.

This property specifies whether automatic UI compatibility transformations
are applied to descendant "fullscreen" [`GuiObjects`](GuiObject.md) of the
[`Class.ScreenGui`](ScreenGui.md) on displays with screen cutouts. Eligibility occurs if
the total area of the descendant [`Class.GuiObject`](GuiObject.md) (including any applied
border or [`Class.UIStroke`](UIStroke.md)) covers the device's safe area both
horizontally and vertically. See the [`Enum.SafeAreaCompatibility`](../enums/SafeAreaCompatibility.md) enum
reference for details.

The default value is [`FullscreenExtension`](../enums/SafeAreaCompatibility.md) in
order to automatically improve the appearance of UI that was authored for
screens without any cutouts. However, it's recommended that you avoid
fullscreen extensions for new work; instead, use the
[`ScreenInsets`](ScreenGui.md) property to specify which
insets should be respected for different [`Class.ScreenGui`](ScreenGui.md) containers.

Note that descendant UI objects will continue to be clipped by the
device's safe area if
[`ClipToDeviceSafeArea`](ScreenGui.md) is set to
`true`.

- **Type:** `SafeAreaCompatibility`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScreenGui.ScreenInsets

Controls the safe area insets that are applied to the contents of the
[`Class.ScreenGui`](ScreenGui.md).

This property controls the safe area insets that are applied to the
contents of the [`Class.ScreenGui`](ScreenGui.md).

The default of [`CoreUISafeInsets`](../enums/ScreenInsets.md) keeps all descendant
[`GuiObjects`](GuiObject.md) inside the core UI safe area, clear of the
Roblox top bar buttons and other screen cutouts like the device's camera
notch.

*[image not included: Mobile device showing UI buttons inside core UI safe area]*

If you set this property to [`None`](../enums/ScreenInsets.md), UI objects may be
obscured behind core UI objects or device cutouts like the camera notch.
As a result, you should only use [`None`](../enums/ScreenInsets.md) for a
[`Class.ScreenGui`](ScreenGui.md) that contains noninteractive content like background
images.

See
[On-Screen UI Containers](../../../ui/on-screen-containers.md#screen-insets)
for alternative examples.

- **Type:** `ScreenInsets`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
