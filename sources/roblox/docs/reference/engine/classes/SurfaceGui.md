---
title: "SurfaceGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SurfaceGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SurfaceGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SurfaceGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f81867f935a2f332b8688372ff6e6217ba85bd025c5b0868bd4072e7de2a7d6e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SurfaceGui

Container for GuiObjects that are rendered on the surface of a part.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SurfaceGuiBase

## Description

[`Class.SurfaceGui`](SurfaceGui.md) allows for the rendering of UI objects onto a part's
surface in the 3D world while also allowing for basic user interaction to
occur. Similar to [`Decals`](Decal.md) and [`Textures`](Texture.md), UI
objects such as [`TextLabels`](TextLabel.md) and
[`ImageLabels`](ImageLabel.md) parented to a [`Class.SurfaceGui`](SurfaceGui.md) face the same
direction as the surface they're on, editable through the
[`Face`](SurfaceGui.md) property.

*[image not included: SurfaceGui on a 3D part in the place with an ImageLabel child to depict a screen console.]*

Note that interactive UI elements like [`ImageButtons`](ImageButton.md) and
[`TextButtons`](TextButton.md) inside a [`Class.SurfaceGui`](SurfaceGui.md) will only receive
user input if they are parented to the [`Class.PlayerGui`](PlayerGui.md), typically via
placing the [`Class.SurfaceGui`](SurfaceGui.md) inside [`Class.StarterGui`](StarterGui.md) (the
[`Adornee`](SurfaceGui.md) property can be used to target a part in
the 3D world while the [`Class.SurfaceGui`](SurfaceGui.md) itself remains in the
[`Class.PlayerGui`](PlayerGui.md)). Additionally, the part's
[`CanQuery`](BasePart.md) property must be `true` for the interactive
UI element to receive input.

See [In-Experience UI](../../../ui/in-experience-containers.md#surface-ui) for
a guide on working with [`Class.SurfaceGui`](SurfaceGui.md) containers.

###### Caching Behavior

To help improve performance, the appearance of a [`Class.SurfaceGui`](SurfaceGui.md) is cached
until one of the following occurs, after which its appearance will be
recomputed on the next rendering frame.

- A descendant is added to or removed from the [`Class.SurfaceGui`](SurfaceGui.md).
- A property of a descendant of the [`Class.SurfaceGui`](SurfaceGui.md) changes.
- A property of the [`Class.SurfaceGui`](SurfaceGui.md) itself changes.

## Properties

### SurfaceGui.AlwaysOnTop

Determines whether the [`Class.SurfaceGui`](SurfaceGui.md) will always be rendered on top
of other 3D objects.

This property determines whether the [`Class.SurfaceGui`](SurfaceGui.md) will always render
on top of other 3D objects.

When set to `false` (default), the [`Class.SurfaceGui`](SurfaceGui.md) renders like other
3D content and is occluded by other 3D objects. When set to `true`, the
[`Class.SurfaceGui`](SurfaceGui.md) always renders on top of 3D content and the appearance
changes significantly:

- Colors match how they appear inside a [`Class.ScreenGui`](ScreenGui.md).
- Text may appear sharper on high DPI devices.
- [`LightInfluence`](SurfaceGui.md) is treated as though
  it's `0`.
- [`Brightness`](SurfaceGui.md) has no effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.Brightness

Determines the factor by which the [`Class.SurfaceGui`](SurfaceGui.md) container's light is
scaled when [`LightInfluence`](SurfaceGui.md) is `0`.

This property determines the factor by which the [`Class.SurfaceGui`](SurfaceGui.md)
container's light is scaled when
[`LightInfluence`](SurfaceGui.md) is `0`. By default, this
property is `1` and can be set to any number between `0` and `1000`. By
modifying this property, the apparent brightness of a [`Class.SurfaceGui`](SurfaceGui.md)
can be better matched to its environment. For instance, a video billboard
can be brightened inside a dark room by increasing
[`Brightness`](SurfaceGui.md) to `10`.

Note that [`Brightness`](SurfaceGui.md) is inaccessible in
Studio and has no effect when either
[`LightInfluence`](SurfaceGui.md) is `1` or
[`AlwaysOnTop`](SurfaceGui.md) is `true`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.CanvasSize

The size of a "virtual screen" in "virtual pixels" which makes
[`SurfaceGuis`](SurfaceGui.md) pixel-to-pixel compatible with
[`ScreenGuis`](ScreenGui.md).

The size of a "virtual screen" in "virtual pixels" which makes
[`SurfaceGuis`](SurfaceGui.md) pixel-to-pixel compatible with
[`ScreenGuis`](ScreenGui.md).

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Sizing
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.ClipsDescendants

Whether portions of [`GuiObjects`](GuiObject.md) that fall outside of the
[`Class.SurfaceGui`](SurfaceGui.md) canvas borders will be drawn.

When set to `true` (default), portions of [`GuiObjects`](GuiObject.md)
that fall outside of the [`Class.SurfaceGui`](SurfaceGui.md) canvas borders will not be
drawn.

Even when this property is `false`, [`GuiObjects`](GuiObject.md) that are
**completely** outside of the canvas will not render.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.LightInfluence

Controls how much the [`Class.SurfaceGui`](SurfaceGui.md) is influenced by environmental
lighting.

Controls how much the [`Class.SurfaceGui`](SurfaceGui.md) is influenced by environmental
lighting, in a range from `0` to `1`. Setting this to `1` means that
surrounding lighting has complete control over the appearance, while
setting it to `0` means that the lighting has no effect.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.MaxDistance

Controls how far away the [`Class.SurfaceGui`](SurfaceGui.md) can be displayed before it
stops rendering.

This property controls how far from the camera the [`Class.SurfaceGui`](SurfaceGui.md) will
be displayed before it stops rendering. A value of `0` means there is no
limit and it will render infinitely far away. The default value of `1000`
works fine for most cases.

For [`SurfaceGuis`](SurfaceGui.md) that appear outdoors, it's recommended
that [`MaxDistance`](SurfaceGui.md) is high enough to ensure
that the container's UI is sufficiently small on the screen when it
appears or disappears, minimizing the sudden pop‑in/out effect.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.PixelsPerStud

Determines the density of pixels used for each world-space stud to render
the contents of the [`Class.SurfaceGui`](SurfaceGui.md).

This property determines the density of pixels used for each world-space
stud to render the contents of the [`Class.SurfaceGui`](SurfaceGui.md). Higher values will
cause the various [`GuiObjects`](GuiObject.md) within to appear smaller if
they are kept the same size. Conversely, lower values will cause objects
to appear larger. However, if the [`GuiObjects`](GuiObject.md) are scaled
proportionally through use of [`Class.UIScale`](UIScale.md), [`Class.GuiObject.Size`](GuiObject.md),
[`Class.TextLabel.TextSize`](TextLabel.md), or similar, this property allows for higher
definition to be used.

It's important to select a value based on how far away you expect a player
to view the [`Class.SurfaceGui`](SurfaceGui.md). Also be mindful that a large pixel density
could negatively affect performance if the face of the adorned part is
large enough.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Sizing
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.SizingMode

Determines whether the [`Class.SurfaceGui`](SurfaceGui.md) will render at a fixed size or
scale with its size in studs.

When set to [`Enum.SurfaceGuiSizingMode.PixelsPerStud`](../enums/SurfaceGuiSizingMode.md) (default), the
[`Class.SurfaceGui`](SurfaceGui.md) renders with a variable size based on
[`PixelsPerStud`](SurfaceGui.md) and the surface's size in
studs.

When set to [`Enum.SurfaceGuiSizingMode.FixedSize`](../enums/SurfaceGuiSizingMode.md), the [`Class.SurfaceGui`](SurfaceGui.md)
renders with a fixed size set through
[`CanvasSize`](SurfaceGui.md).

- **Type:** `SurfaceGuiSizingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Sizing
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.ToolPunchThroughDistance

Sets the distance in which left clicking starts acting on the
[`Class.SurfaceGui`](SurfaceGui.md) instead of for the held [`Class.Tool`](Tool.md).

Sets the distance in which left clicking starts acting on the
[`Class.SurfaceGui`](SurfaceGui.md) instead of for the held [`Class.Tool`](Tool.md). If a character is
within this distance of the [`Class.SurfaceGui`](SurfaceGui.md), the [`Class.Tool`](Tool.md) will not
activate on click.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGui.ZOffset

Layers this [`Class.SurfaceGui`](SurfaceGui.md) in relation to other
[`SurfaceGuis`](SurfaceGui.md) on the same face.

Layers this [`Class.SurfaceGui`](SurfaceGui.md) in relation to others on the same face
(changing this does not visually "lift" or "sink" a [`Class.SurfaceGui`](SurfaceGui.md)
from the surface).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
