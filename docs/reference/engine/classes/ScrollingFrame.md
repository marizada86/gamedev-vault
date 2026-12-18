---
title: "ScrollingFrame"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ScrollingFrame.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ScrollingFrame.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ScrollingFrame
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e08dcfb8d9de984ff41e7dca14e4972958cc9a3d48c04b3c3c8b75774b674e1a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScrollingFrame

`ScrollingFrame` is a special [`Class.Frame`](Frame.md) type with built-in scrolling
interactivity and different ways to customize how the scrolling works.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject

## Description

`ScrollingFrame` is a special [`Class.Frame`](Frame.md) type with built-in scrolling
interactivity and different ways to customize how the scrolling works.

*[image not included: Example ScrollingFrame on the screen containing a tabbed category bar and a list of magical items for the player to consider purchasing.]*

## Properties

### ScrollingFrame.AbsoluteCanvasSize

The size of the area that is scrollable, in offsets.

The size of the area that is scrollable, in offsets. This property is set
to the maximum of the [`CanvasSize`](ScrollingFrame.md)
property and the size of the children if
[`AutomaticCanvasSize`](ScrollingFrame.md) is set to
something other than [`Enum.AutomaticSize.None`](../enums/AutomaticSize.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Scrolling
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.AbsoluteWindowSize

The size of the frame, in offsets, without the scroll bars.

The size of the frame, in offsets, without the scroll bars. This read-only
property represents the visible content area of the `ScrollingFrame`: the
frame's [`AbsoluteSize`](GuiBase2d.md) minus the space
occupied by any currently visible scroll bar gutters
([`ScrollBarThickness`](ScrollingFrame.md)). If no
scroll bars are visible, this equals the frame's absolute size.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Scrolling
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.AutomaticCanvasSize

Determines whether [`Class.ScrollingFrame.CanvasSize`](ScrollingFrame.md) is resized based on
child content.

This property is used to automatically size parent UI objects based on the
size of its descendants. You can use this property to dynamically add text
and other content to a `ScrollingFrame` at edit or run time and the size
will adjust to fit that content.

When this property is set to an [`Enum.AutomaticSize`](../enums/AutomaticSize.md) value other than
[`None`](../enums/AutomaticSize.md),
[`AbsoluteCanvasSize`](ScrollingFrame.md) may resize
depending on its child content.

- **Type:** `AutomaticSize`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.BottomImage

Image that displays on the bottom of a vertical scroll bar, or the right
of a horizontal scroll bar (rotated 90&deg; counterclockwise for a
horizontal scroll bar).

Image that displays on the bottom of a vertical scroll bar, or the right
of a horizontal scroll bar (rotated 90&deg; counterclockwise for a
horizontal scroll bar).

*[image not included: Diagram showing the three image asset elements which construct a scrolling frame's scroll bar.]*

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.BottomImageContent

The [`Datatype.Content`](../datatypes/Content.md)-typed equivalent of
[`BottomImage`](ScrollingFrame.md).

Image that displays on the bottom of a vertical scroll bar, or the right
of a horizontal scroll bar (rotated 90&deg; counterclockwise for a
horizontal scroll bar). Only supports asset URIs as textures.

*[image not included: Diagram showing the three image asset elements which construct a scrolling frame's scroll bar.]*

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.CanvasPosition

Reflects the **current** positional offset of the canvas within the frame,
in pixels, and sets the position of scroll bars accordingly.

Reflects the **current** positional offset of the canvas within the frame,
in pixels, and sets the position of scroll bars accordingly. Note that
this property doesn't do anything if scroll bars aren't visible.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.CanvasSize

Determines the size of the scrollable area.

Determines the size of the scrollable area. For an adaptive alternative
based on the overall size of children within the `ScrollingFrame`,
consider using
[`AutomaticCanvasSize`](ScrollingFrame.md).

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.ElasticBehavior

Determines if and when elastic scrolling is allowed on touch‑enabled
devices.

This property determines if and when elastic scrolling is allowed on
touch‑enabled devices. Defaults to [`WhenScrollable`](../enums/ElasticBehavior.md).

- **Type:** `ElasticBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.HorizontalScrollBarInset

Indicates whether [`CanvasSize`](ScrollingFrame.md) is inset by
[`ScrollBarThickness`](ScrollingFrame.md) on the
horizontal axis.

Indicates whether the scrollable canvas is inset by
[`ScrollBarThickness`](ScrollingFrame.md) to account
for the horizontal scroll bar. Because the horizontal scroll bar occupies
space along the bottom edge, this inset reduces the canvas height.
Defaults to [`Enum.ScrollBarInset.None`](../enums/ScrollBarInset.md).

- [`None`](../enums/ScrollBarInset.md) — the canvas is never inset; content may be
  obscured behind the horizontal scroll bar when it is visible.
- [`ScrollBar`](../enums/ScrollBarInset.md) — the canvas is inset only while the
  horizontal scroll bar is visible.
- [`Always`](../enums/ScrollBarInset.md) — the canvas is always inset regardless of
  whether the horizontal scroll bar is visible.

- **Type:** `ScrollBarInset`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.MidImage

Image which spans the area between
[`TopImage`](ScrollingFrame.md) and
[`BottomImage`](ScrollingFrame.md) (rotated 90&deg;
counterclockwise for a horizontal scroll bar).

Image which spans the area between
[`TopImage`](ScrollingFrame.md) and
[`BottomImage`](ScrollingFrame.md) (rotated 90&deg;
counterclockwise for a horizontal scroll bar). This image automatically
scales to fill the space between the cap segments.

*[image not included: Diagram showing the three image asset elements which construct a scrolling frame's scroll bar.]*

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.MidImageContent

The [`Datatype.Content`](../datatypes/Content.md)-typed equivalent of
[`MidImage`](ScrollingFrame.md).

Image which spans the area between
[`TopImageContent`](ScrollingFrame.md) and
[`BottomImageContent`](ScrollingFrame.md) (rotated
90&deg; counterclockwise for a horizontal scroll bar). This image
automatically scales to fill the space between the cap segments. Only
supports asset URIs as textures.

*[image not included: Diagram showing the three image asset elements which construct a scrolling frame's scroll bar.]*

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.ScrollBarImageColor3

Determines how the rendered scroll bar images are colorized.

Determines how the scroll bar images
([`TopImage`](ScrollingFrame.md),
[`MidImage`](ScrollingFrame.md),
[`BottomImage`](ScrollingFrame.md)) are colorized. When set to
white, no colorization occurs. This property is useful for reusing image
assets; if the source images are completely white with transparency, you
can set the color of the entire scroll bar at once.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.ScrollBarImageTransparency

Determines the opacity of the scroll bar images.

Determines the opacity of the scroll bar images
([`TopImage`](ScrollingFrame.md),
[`MidImage`](ScrollingFrame.md),
[`BottomImage`](ScrollingFrame.md)). A value of `0` is
completely opaque and a value of `1` is completely transparent
(invisible).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.ScrollBarThickness

Thickness of the scroll bar in pixels; applies to both horizontal and
vertical scroll bars.

Thickness of the scroll bar in pixels; applies to both horizontal and
vertical scroll bars. If set to `0`, no scroll bars are rendered.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.ScrollingDirection

Determines the direction(s) in which scrolling is allowed.

This property determines the direction(s) in which scrolling is allowed.
If scrolling is disallowed in a direction, the associated scroll bar will
not appear. Defaults to [`Enum.ScrollingDirection.XY`](../enums/ScrollingDirection.md).

- **Type:** `ScrollingDirection`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.ScrollingEnabled

Determines whether scrolling is allowed on the frame.

Determines whether scrolling is allowed on the frame. If `false`, no
scroll bars will be rendered.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.TopImage

Image which displays on the top of a vertical scroll bar, or the left of a
horizontal scroll bar (rotated 90&deg; counterclockwise for a horizontal
scroll bar).

Image which displays on the top of a vertical scroll bar, or the left of a
horizontal scroll bar (rotated 90&deg; counterclockwise for a horizontal
scroll bar).

*[image not included: Diagram showing the three image asset elements which construct a scrolling frame's scroll bar.]*

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.TopImageContent

The [`Datatype.Content`](../datatypes/Content.md)-typed equivalent of
[`TopImage`](ScrollingFrame.md).

Image which displays on the top of a vertical scroll bar, or the left of a
horizontal scroll bar (rotated 90&deg; counterclockwise for a horizontal
scroll bar). Only supports asset URIs as textures. Defaults to the
built-in scroll bar top cap texture
(`rbxasset://textures/ui/Scroll/scroll-top.png`).

*[image not included: Diagram showing the three image asset elements which construct a scrolling frame's scroll bar.]*

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.VerticalScrollBarInset

Indicates whether [`CanvasSize`](ScrollingFrame.md) is inset by
[`ScrollBarThickness`](ScrollingFrame.md) on the
vertical axis.

Indicates whether the scrollable canvas is inset by
[`ScrollBarThickness`](ScrollingFrame.md) to account
for the vertical scroll bar. Because the vertical scroll bar occupies
space along a side edge, this inset reduces the canvas width. Defaults to
[`Enum.ScrollBarInset.None`](../enums/ScrollBarInset.md).

- [`None`](../enums/ScrollBarInset.md) — the canvas is never inset; content may be
  obscured behind the vertical scroll bar when it is visible.
- [`ScrollBar`](../enums/ScrollBarInset.md) — the canvas is inset only while the
  vertical scroll bar is visible.
- [`Always`](../enums/ScrollBarInset.md) — the canvas is always inset regardless of
  whether the vertical scroll bar is visible.

- **Type:** `ScrollBarInset`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ScrollingFrame.VerticalScrollBarPosition

Indicates whether the vertical scroll bar is positioned to the left or
right of the canvas.

Indicates whether the vertical scroll bar is positioned to the left or
right of the canvas. Defaults to [`Enum.VerticalScrollBarPosition.Right`](../enums/VerticalScrollBarPosition.md).

- **Type:** `VerticalScrollBarPosition`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scrolling
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### ScrollingFrame:GetScrollVelocity

Returns a [`Datatype.Vector2`](../datatypes/Vector2.md) representing the current inertial scroll
velocity after the user stops their input.

Returns a [`Datatype.Vector2`](../datatypes/Vector2.md) representing the current inertial scroll
velocity after the user stops their input, for example lifts their finger
off the `ScrollingFrame` on a touch-enabled device.

Note that this method may only produce noticable data on an actual device
or in an emulated scenario from Studio's **Device&nbsp;Emulator**.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Vector2` — The current inertial scroll velocity in pixels per second on each axis, or `(0, 0)` if the frame is not coasting.

### ScrollingFrame:ResetScrollVelocity

Resets the inertial scroll velocity of the `ScrollingFrame` to `0` on both
axes.

Resets the inertial scroll velocity of the `ScrollingFrame` to `0` on both
axes.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `()`
