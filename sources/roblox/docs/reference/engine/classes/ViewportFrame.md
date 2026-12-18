---
title: "ViewportFrame"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ViewportFrame.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ViewportFrame.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ViewportFrame
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9fb0391e6720b9f1cfb0ee755f3f72f02d3d41418451d8e958f4f3a298148df4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ViewportFrame

[`Class.GuiObject`](GuiObject.md) that renders 3D objects inside its bounds.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject
- **Code samples:** viewportframe---create-gui, viewportframe---control-camera

## Description

`ViewportFrame` is a [`Class.GuiObject`](GuiObject.md) that renders 3D objects inside its
bounds, offering a way to display 3D objects in a 2D space like a
[`Class.ScreenGui`](ScreenGui.md). This object has the following caveats:

- No shadows or
  [post-processing](../../../environment/post-processing-effects.md) effects
  are rendered.

- [`Enum.Material.Neon`](../enums/Material.md) and [`Enum.Material.Glass`](../enums/Material.md) materials render at the
  lowest quality.

- Nested [`GuiObjects`](GuiObject.md) aren't supported.

- By default, lighting inside a `ViewportFrame` acts as if
  [`Class.Lighting.EnvironmentSpecularScale`](Lighting.md) and
  [`Class.Lighting.EnvironmentDiffuseScale`](Lighting.md) are both set to `0`, so properties
  that rely on these fields, such as [`Class.SurfaceAppearance.MetalnessMap`](SurfaceAppearance.md),
  may look different.

- This object can use a [`Class.Sky`](Sky.md) child as a cubemap for reflections, in
  which case only the [`Class.Sky`](Sky.md) object's six `Skybox[…]` properties are
  used. Assuming these properties are valid, lighting inside the
  `ViewportFrame` acts similarly to if
  [`Class.Lighting.EnvironmentSpecularScale`](Lighting.md) and
  [`Class.Lighting.EnvironmentDiffuseScale`](Lighting.md) are both set to `1`. For details,
  see [here](../../../ui/viewport-frames.md).

## Properties

### ViewportFrame.Ambient

The lighting hue applied to the area within the `ViewportFrame`.

This property determines the lighting hue applied to the area within the
`ViewportFrame`. Defaults to
<Typography noWrap>[`Color3.fromRGB(200, 200, 200)`](../datatypes/Color3.md)</Typography>
(ghost grey).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ViewportFrame.CurrentCamera

[`Class.Camera`](Camera.md) that is used to render children objects.

[`Class.Camera`](Camera.md) instance that is used to render children objects. Defaults
to `nil`.

The [`Class.Camera`](Camera.md) object does not replicate so the
[`Class.ViewportFrame.CurrentCamera`](ViewportFrame.md) won't replicate either. When you set
this property, [`Class.Camera.CFrame`](Camera.md) and [`Class.Camera.FieldOfView`](Camera.md) will
be saved and replicate with the `ViewportFrame` internally so the client
can render the frame without a [`Class.Camera`](Camera.md) object.

- **Type:** `Camera`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### ViewportFrame.ImageColor3

Determines how the rendered viewport image will be colorized.

This property determines how the rendered viewport image will be
colorized, allowing you to change the color without directly modifying the
rendered object. The default colorization value is <Typography
noWrap>[`Color3.new(1, 1, 1)`](../datatypes/Color3.md)</Typography> (white) at which
no color modification occurs.

See also [`ImageTransparency`](ViewportFrame.md) which
determines the transparency of the rendered image.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ViewportFrame.ImageTransparency

Determines the transparency of the rendered viewport image.

This property determines the transparency of the rendered viewport image,
allowing you to change the transparency without directly modifying the
rendered object. A value of `0` (default) is completely opaque and a value
of `1` is completely transparent (invisible).

See also [`ImageColor3`](ViewportFrame.md) which determines
how the rendered image will be colorized.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ViewportFrame.LightColor

The color of the emitted light.

The color of the emitted light. Defaults to
<Typography noWrap>[`Color3.fromRGB(140, 140, 140)`](../datatypes/Color3.md)</Typography>
(silver).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ViewportFrame.LightDirection

A [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the light source.

A [`Datatype.Vector3`](../datatypes/Vector3.md) representing the direction of the light source from
position <Typography noWrap>`(0, 0, 0)`</Typography>. Defaults to
<Typography noWrap>[`Vector3.new(-1, -1, -1)`](../datatypes/Vector3.md)</Typography>.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
