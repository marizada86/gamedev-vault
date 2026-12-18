---
title: "UICorner"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UICorner.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UICorner.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UICorner
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6307cd6b2c06c2e54e4b5306338d52e26d8bea3c4b6f7520e8a30625a4bdaa23
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UICorner

UI modifier which applies deformation to corners of its parent
[`Class.GuiObject`](GuiObject.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent

## Description

`UICorner` is a modifier which applies deformation to corners of its parent
[`Class.GuiObject`](GuiObject.md). Input, but not descendants, will be clipped to the round
corner area. See
[UI appearance modifiers](../../../ui/appearance-modifiers.md#corners) for
examples.

In order to keep the circular shape of round corners, each corner radius
([`Datatype.UDim`](../datatypes/UDim.md)) is internally calculated as follows:

- The radius of the **X** axis is always the same as the radius of **Y** axis.
- [`Scale`](../datatypes/UDim.md) rounding will always apply to the **minimum**
  width or height.
- Rounded rectangles will always be in a "pill" shape if
  [`CornerRadius`](UICorner.md) is set to a value that leads to a
  calculated result greater than half of the rectangle's minimum width or
  height.

Alternatively to `UICorner`, rounded corners can be accomplished using
**slices** which are suitable for decorative borders that are not simply
rounded. See [9‑Slice Design](../../../ui/9-slice.md) for details.

Note that `UICorner` can not be applied to a [`Class.ScrollingFrame`](ScrollingFrame.md).

###### Individual Corners

Each corner has its own radius property
([`TopLeftRadius`](UICorner.md),
[`TopRightRadius`](UICorner.md),
[`BottomRightRadius`](UICorner.md),
[`BottomLeftRadius`](UICorner.md)). The
[`CornerRadius`](UICorner.md) property is a convenience shorthand
that sets all four corners at once and reads from
[`TopLeftRadius`](UICorner.md).

When using [styling](../../../ui/styling/index.md) with `UICorner`, avoid
configuring both [`CornerRadius`](UICorner.md) and the individual
corner radii in style rules at the same time, as this may produce unexpected
results.

## Properties

### UICorner.BottomLeftRadius

Determines the radius of the bottom-left corner.

This property is currently in beta. To use it, enable **New UI
Capabilities** in Studio's beta features window.

A [`Datatype.UDim`](../datatypes/UDim.md) property that determines the radius of the bottom-left
corner independently. Setting [`CornerRadius`](UICorner.md)
overwrites all four individual corner radii to the same value.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Individual Corners
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UICorner.BottomRightRadius

Determines the radius of the bottom-right corner.

This property is currently in beta. To use it, enable **New UI
Capabilities** in Studio's beta features window.

A [`Datatype.UDim`](../datatypes/UDim.md) property that determines the radius of the bottom-right
corner independently. Setting [`CornerRadius`](UICorner.md)
overwrites all four individual corner radii to the same value.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Individual Corners
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UICorner.CornerRadius

Sets all four corner radii at once and reads from
[`TopLeftRadius`](UICorner.md).

A convenience [`Datatype.UDim`](../datatypes/UDim.md) property that acts as a shorthand for the
four individual corner radius properties. Writing to this property sets
[`TopLeftRadius`](UICorner.md),
[`TopRightRadius`](UICorner.md),
[`BottomRightRadius`](UICorner.md), and
[`BottomLeftRadius`](UICorner.md) to the same value.
Reading this property returns the value of
[`TopLeftRadius`](UICorner.md).

- **Type:** `UDim`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### UICorner.TopLeftRadius

Determines the radius of the top-left corner.

This property is currently in beta. To use it, enable **New UI
Capabilities** in Studio's beta features window.

A [`Datatype.UDim`](../datatypes/UDim.md) property that determines the radius of the top-left
corner independently. Setting [`CornerRadius`](UICorner.md)
overwrites all four individual corner radii to the same value.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Individual Corners
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UICorner.TopRightRadius

Determines the radius of the top-right corner.

This property is currently in beta. To use it, enable **New UI
Capabilities** in Studio's beta features window.

A [`Datatype.UDim`](../datatypes/UDim.md) property that determines the radius of the top-right
corner independently. Setting [`CornerRadius`](UICorner.md)
overwrites all four individual corner radii to the same value.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Individual Corners
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
