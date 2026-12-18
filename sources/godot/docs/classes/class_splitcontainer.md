---
title: "SplitContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_splitcontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_splitcontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_splitcontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9c4b1689807cf0875fbe6a457429f1552737e23574612c26c826392e13a8dc57
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SplitContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [HSplitContainer](class_hsplitcontainer.md), [VSplitContainer](class_vsplitcontainer.md)

A container that arranges child controls horizontally or vertically and provides grabbers for adjusting the split ratios between them.

## Description

A container that arranges child controls horizontally or vertically and creates grabbers between them. The grabbers can be dragged around to change the size relations between the child controls.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [bool](class_bool.md) | [collapsed](class_splitcontainer.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [drag_area_highlight_in_editor](class_splitcontainer.md) | `false` |
| [int](class_int.md) | [drag_area_margin_begin](class_splitcontainer.md) | `0` |
| [int](class_int.md) | [drag_area_margin_end](class_splitcontainer.md) | `0` |
| [int](class_int.md) | [drag_area_offset](class_splitcontainer.md) | `0` |
| [bool](class_bool.md) | [drag_nested_intersections](class_splitcontainer.md) | `false` |
| [DraggerVisibility](class_splitcontainer.md) | [dragger_visibility](class_splitcontainer.md) | `0` |
| [bool](class_bool.md) | [dragging_enabled](class_splitcontainer.md) | `true` |
| [int](class_int.md) | [split_offset](class_splitcontainer.md) | `0` |
| [PackedInt32Array](class_packedint32array.md) | [split_offsets](class_splitcontainer.md) | `PackedInt32Array(0)` |
| [bool](class_bool.md) | [touch_dragger_enabled](class_splitcontainer.md) | `false` |
| [bool](class_bool.md) | [vertical](class_splitcontainer.md) | `false` |

## Methods

| \|void\| | [clamp_split_offset](class_splitcontainer.md)(priority_index\: [int](class_int.md) = 0) |
| --- | --- |
| [Control](class_control.md) | [get_drag_area_control](class_splitcontainer.md)() |
| [Array](class_array.md)\[[Control](class_control.md)\] | [get_drag_area_controls](class_splitcontainer.md)() |

## Theme Properties

| [Color](class_color.md) | [touch_dragger_color](class_splitcontainer.md) | `Color(1, 1, 1, 0.3)` |
| --- | --- | --- |
| [Color](class_color.md) | [touch_dragger_hover_color](class_splitcontainer.md) | `Color(1, 1, 1, 0.6)` |
| [Color](class_color.md) | [touch_dragger_pressed_color](class_splitcontainer.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [autohide](class_splitcontainer.md) | `1` |
| [int](class_int.md) | [minimum_grab_thickness](class_splitcontainer.md) | `6` |
| [int](class_int.md) | [separation](class_splitcontainer.md) | `12` |
| [Texture2D](class_texture2d.md) | [grabber](class_splitcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [h_grabber](class_splitcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [h_touch_dragger](class_splitcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [touch_dragger](class_splitcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [v_grabber](class_splitcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [v_touch_dragger](class_splitcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [split_bar_background](class_splitcontainer.md) |  |

----

## Signals

**drag_ended**() [🔗](class_splitcontainer.md)

Emitted when the user ends dragging.

----

**drag_started**() [🔗](class_splitcontainer.md)

Emitted when the user starts dragging.

----

**dragged**(offset\: [int](class_int.md)) [🔗](class_splitcontainer.md)

Emitted when any dragger is dragged by user.

----

## Enumerations

enum **DraggerVisibility**: [🔗](class_splitcontainer.md)

[DraggerVisibility](class_splitcontainer.md) **DRAGGER_VISIBLE** = `0`

The split dragger icon is always visible when [autohide](class_splitcontainer.md) is `false`, otherwise visible only when the cursor hovers it.

The size of the grabber icon determines the minimum [separation](class_splitcontainer.md).

The dragger icon is automatically hidden if the length of the grabber icon is longer than the split bar.

[DraggerVisibility](class_splitcontainer.md) **DRAGGER_HIDDEN** = `1`

The split dragger icon is never visible regardless of the value of [autohide](class_splitcontainer.md).

The size of the grabber icon determines the minimum [separation](class_splitcontainer.md).

[DraggerVisibility](class_splitcontainer.md) **DRAGGER_HIDDEN_COLLAPSED** = `2`

The split dragger icon is not visible, and the split bar is collapsed to zero thickness.

----

## Property Descriptions

[bool](class_bool.md) **collapsed** = `false` [🔗](class_splitcontainer.md)

- |void| **set_collapsed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collapsed**()

If `true`, the draggers will be disabled and the children will be sized as if all [split_offsets](class_splitcontainer.md) were `0`.

----

[bool](class_bool.md) **drag_area_highlight_in_editor** = `false` [🔗](class_splitcontainer.md)

- |void| **set_drag_area_highlight_in_editor**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drag_area_highlight_in_editor_enabled**()

Highlights the drag area [Rect2](class_rect2.md) so you can see where it is during development. The drag area is gold if [dragging_enabled](class_splitcontainer.md) is `true`, and red if `false`.

----

[int](class_int.md) **drag_area_margin_begin** = `0` [🔗](class_splitcontainer.md)

- |void| **set_drag_area_margin_begin**(value\: [int](class_int.md))
- [int](class_int.md) **get_drag_area_margin_begin**()

Reduces the size of the drag area and split bar [split_bar_background](class_splitcontainer.md) at the beginning of the container.

----

[int](class_int.md) **drag_area_margin_end** = `0` [🔗](class_splitcontainer.md)

- |void| **set_drag_area_margin_end**(value\: [int](class_int.md))
- [int](class_int.md) **get_drag_area_margin_end**()

Reduces the size of the drag area and split bar [split_bar_background](class_splitcontainer.md) at the end of the container.

----

[int](class_int.md) **drag_area_offset** = `0` [🔗](class_splitcontainer.md)

- |void| **set_drag_area_offset**(value\: [int](class_int.md))
- [int](class_int.md) **get_drag_area_offset**()

Shifts the drag area in the axis of the container to prevent the drag area from overlapping the [ScrollBar](class_scrollbar.md) or other selectable [Control](class_control.md) of a child node.

----

[bool](class_bool.md) **drag_nested_intersections** = `false` [🔗](class_splitcontainer.md)

- |void| **set_drag_nested_intersections**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_dragging_nested_intersections**()

Adds extra draggers at the intersection of the draggers of two SplitContainers to allow dragging both at once. This must be set to `true` for both SplitContainers, and one needs to be a descendant of the other. They also must be orthogonal (their [vertical](class_splitcontainer.md) are different) and the descendant must be next to at least one of the ancestor's draggers (within [minimum_grab_thickness](class_splitcontainer.md)).

----

[DraggerVisibility](class_splitcontainer.md) **dragger_visibility** = `0` [🔗](class_splitcontainer.md)

- |void| **set_dragger_visibility**(value\: [DraggerVisibility](class_splitcontainer.md))
- [DraggerVisibility](class_splitcontainer.md) **get_dragger_visibility**()

Determines the dragger's visibility. This property does not determine whether dragging is enabled or not. Use [dragging_enabled](class_splitcontainer.md) for that.

----

[bool](class_bool.md) **dragging_enabled** = `true` [🔗](class_splitcontainer.md)

- |void| **set_dragging_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_dragging_enabled**()

Enables or disables split dragging.

----

[int](class_int.md) **split_offset** = `0` [🔗](class_splitcontainer.md)

- |void| **set_split_offset**(value\: [int](class_int.md))
- [int](class_int.md) **get_split_offset**()

**Deprecated:** Use [split_offsets](class_splitcontainer.md) instead. The first element of the array is the split offset between the first two children.

The first element of [split_offsets](class_splitcontainer.md).

----

[PackedInt32Array](class_packedint32array.md) **split_offsets** = `PackedInt32Array(0)` [🔗](class_splitcontainer.md)

- |void| **set_split_offsets**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_split_offsets**()

Offsets for each dragger in pixels. Each one is the offset of the split between the [Control](class_control.md) nodes before and after the dragger, with `0` being the default position. The default position is based on the [Control](class_control.md) nodes expand flags and minimum sizes. See [Control.size_flags_horizontal](class_control.md), [Control.size_flags_vertical](class_control.md), and [Control.size_flags_stretch_ratio](class_control.md).

If none of the [Control](class_control.md) nodes before the dragger are expanded, the default position will be at the start of the **SplitContainer**. If none of the [Control](class_control.md) nodes after the dragger are expanded, the default position will be at the end of the **SplitContainer**. If the dragger is in between expanded [Control](class_control.md) nodes, the default position will be in the middle, based on the [Control.size_flags_stretch_ratio](class_control.md)s and minimum sizes.

**Note:** If the split offsets cause [Control](class_control.md) nodes to overlap, the first split will take priority when resolving the positions.

----

[bool](class_bool.md) **touch_dragger_enabled** = `false` [🔗](class_splitcontainer.md)

- |void| **set_touch_dragger_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_touch_dragger_enabled**()

If `true`, a touch-friendly drag handle will be enabled for better usability on smaller screens. Unlike the standard grabber, this drag handle overlaps the **SplitContainer**'s children and does not affect their minimum separation. The standard grabber will no longer be drawn when this option is enabled.

----

[bool](class_bool.md) **vertical** = `false` [🔗](class_splitcontainer.md)

- |void| **set_vertical**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_vertical**()

If `true`, the **SplitContainer** will arrange its children vertically, rather than horizontally.

Can't be changed when using [HSplitContainer](class_hsplitcontainer.md) and [VSplitContainer](class_vsplitcontainer.md).

----

## Method Descriptions

|void| **clamp_split_offset**(priority_index\: [int](class_int.md) = 0) [🔗](class_splitcontainer.md)

Clamps the [split_offsets](class_splitcontainer.md) values to ensure they are within valid ranges and do not overlap with each other. When overlaps occur, this method prioritizes one split offset (at index `priority_index`) by clamping any overlapping split offsets to it.

----

[Control](class_control.md) **get_drag_area_control**() [🔗](class_splitcontainer.md)

**Deprecated:** Use the first element of [get_drag_area_controls()](class_splitcontainer.md) instead.

Returns the drag area [Control](class_control.md). For example, you can move a pre-configured button into the drag area [Control](class_control.md) so that it rides along with the split bar. Try setting the [Button](class_button.md) anchors to `center` prior to the `reparent()` call.

```
$BarnacleButton.reparent($SplitContainer.get_drag_area_control())
```

**Note:** The drag area [Control](class_control.md) is drawn over the **SplitContainer**'s children, so [CanvasItem](class_canvasitem.md) draw objects called from the [Control](class_control.md) and children added to the [Control](class_control.md) will also appear over the **SplitContainer**'s children. Try setting [Control.mouse_filter](class_control.md) of custom children to [Control.MOUSE_FILTER_IGNORE](class_control.md) to prevent blocking the mouse from dragging if desired.

**Warning:** This is a required internal node, removing and freeing it may cause a crash.

----

[Array](class_array.md)\[[Control](class_control.md)\] **get_drag_area_controls**() [🔗](class_splitcontainer.md)

Returns an [Array](class_array.md) of the drag area [Control](class_control.md)s. These are the interactable [Control](class_control.md) nodes between each child. For example, this can be used to add a pre-configured button to a drag area [Control](class_control.md) so that it rides along with the split bar. Try setting the [Button](class_button.md) anchors to `center` prior to the [Node.reparent()](class_node.md) call.

```
$BarnacleButton.reparent($SplitContainer.get_drag_area_controls()[0])
```

**Note:** The drag area [Control](class_control.md)s are drawn over the **SplitContainer**'s children, so [CanvasItem](class_canvasitem.md) draw objects called from a drag area and children added to it will also appear over the **SplitContainer**'s children. Try setting [Control.mouse_filter](class_control.md) of custom children to [Control.MOUSE_FILTER_IGNORE](class_control.md) to prevent blocking the mouse from dragging if desired.

**Warning:** These are required internal nodes, removing or freeing them may cause a crash.

----

## Theme Property Descriptions

[Color](class_color.md) **touch_dragger_color** = `Color(1, 1, 1, 0.3)` [🔗](class_splitcontainer.md)

The color of the touch dragger.

----

[Color](class_color.md) **touch_dragger_hover_color** = `Color(1, 1, 1, 0.6)` [🔗](class_splitcontainer.md)

The color of the touch dragger when hovered.

----

[Color](class_color.md) **touch_dragger_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_splitcontainer.md)

The color of the touch dragger when pressed.

----

[int](class_int.md) **autohide** = `1` [🔗](class_splitcontainer.md)

Boolean value. If `1` (`true`), the grabbers will hide automatically when they aren't under the cursor. If `0` (`false`), the grabbers are always visible. The [dragger_visibility](class_splitcontainer.md) must be [DRAGGER_VISIBLE](class_splitcontainer.md).

----

[int](class_int.md) **minimum_grab_thickness** = `6` [🔗](class_splitcontainer.md)

The minimum thickness of the area users can click on to grab a split bar. This ensures that the split bar can still be dragged if [separation](class_splitcontainer.md) or [h_grabber](class_splitcontainer.md) / [v_grabber](class_splitcontainer.md)'s size is too narrow to easily select.

----

[int](class_int.md) **separation** = `12` [🔗](class_splitcontainer.md)

The split bar thickness, i.e., the gap between each child of the container. This is overridden by the size of the grabber icon if [dragger_visibility](class_splitcontainer.md) is set to [DRAGGER_VISIBLE](class_splitcontainer.md), or [DRAGGER_HIDDEN](class_splitcontainer.md), and [separation](class_splitcontainer.md) is smaller than the size of the grabber icon in the same axis.

**Note:** To obtain [separation](class_splitcontainer.md) values less than the size of the grabber icon, for example a `1 px` hairline, set [h_grabber](class_splitcontainer.md) or [v_grabber](class_splitcontainer.md) to a new [ImageTexture](class_imagetexture.md), which effectively sets the grabber icon size to `0 px`.

----

[Texture2D](class_texture2d.md) **grabber** [🔗](class_splitcontainer.md)

The icon used for the grabbers drawn in the separations. This is only used in [HSplitContainer](class_hsplitcontainer.md) and [VSplitContainer](class_vsplitcontainer.md). For **SplitContainer**, see [h_grabber](class_splitcontainer.md) and [v_grabber](class_splitcontainer.md) instead.

----

[Texture2D](class_texture2d.md) **h_grabber** [🔗](class_splitcontainer.md)

The icon used for the grabbers drawn in the separations when [vertical](class_splitcontainer.md) is `false`.

----

[Texture2D](class_texture2d.md) **h_touch_dragger** [🔗](class_splitcontainer.md)

The icon used for the drag handle when [touch_dragger_enabled](class_splitcontainer.md) is `true` and [vertical](class_splitcontainer.md) is `false`.

----

[Texture2D](class_texture2d.md) **touch_dragger** [🔗](class_splitcontainer.md)

The icon used for the drag handle when [touch_dragger_enabled](class_splitcontainer.md) is `true`. This is only used in [HSplitContainer](class_hsplitcontainer.md) and [VSplitContainer](class_vsplitcontainer.md). For **SplitContainer**, see [h_touch_dragger](class_splitcontainer.md) and [v_touch_dragger](class_splitcontainer.md) instead.

----

[Texture2D](class_texture2d.md) **v_grabber** [🔗](class_splitcontainer.md)

The icon used for the grabbers drawn in the separations when [vertical](class_splitcontainer.md) is `true`.

----

[Texture2D](class_texture2d.md) **v_touch_dragger** [🔗](class_splitcontainer.md)

The icon used for the drag handle when [touch_dragger_enabled](class_splitcontainer.md) is `true` and [vertical](class_splitcontainer.md) is `true`.

----

[StyleBox](class_stylebox.md) **split_bar_background** [🔗](class_splitcontainer.md)

Determines the background of the split bar if its thickness is greater than zero.
