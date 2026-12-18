---
title: "SubViewportContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_subviewportcontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_subviewportcontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_subviewportcontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 85b92a27ba82cd3758dafa224ebc20152927a9b6102f8f7149013d82d11cb211
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SubViewportContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A container used for displaying the contents of a [SubViewport](class_subviewport.md).

## Description

A container that displays the contents of underlying [SubViewport](class_subviewport.md) child nodes. It uses the combined size of the [SubViewport](class_subviewport.md)s as minimum size, unless [stretch](class_subviewportcontainer.md) is enabled.

**Note:** Changing a **SubViewportContainer**'s [Control.scale](class_control.md) will cause its contents to appear distorted. To change its visual size without causing distortion, adjust the node's offset properties instead (if it's not already in a container).

**Note:** The **SubViewportContainer** forwards mouse-enter and mouse-exit notifications to its sub-viewports.

## Properties

| [FocusMode](class_control.md) | focus_mode | `1` (overrides [Control](class_control.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | [mouse_target](class_subviewportcontainer.md) | `false` |
| [bool](class_bool.md) | [stretch](class_subviewportcontainer.md) | `false` |
| [int](class_int.md) | [stretch_shrink](class_subviewportcontainer.md) | `1` |

## Methods

| [bool](class_bool.md) | [_propagate_input_event](class_subviewportcontainer.md)(event\: [InputEvent](class_inputevent.md)) \|virtual\| \|const\| |
| --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **mouse_target** = `false` [🔗](class_subviewportcontainer.md)

- |void| **set_mouse_target**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_mouse_target_enabled**()

Configure, if either the **SubViewportContainer** or alternatively the [Control](class_control.md) nodes of its [SubViewport](class_subviewport.md) children should be available as targets of mouse-related functionalities, like identifying the drop target in drag-and-drop operations or cursor shape of hovered [Control](class_control.md) node.

If `false`, the [Control](class_control.md) nodes inside its [SubViewport](class_subviewport.md) children are considered as targets.

If `true`, the **SubViewportContainer** itself will be considered as a target.

----

[bool](class_bool.md) **stretch** = `false` [🔗](class_subviewportcontainer.md)

- |void| **set_stretch**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_stretch_enabled**()

If `true`, the sub-viewport will be automatically resized to the control's size.

**Note:** If `true`, this will prohibit changing [SubViewport.size](class_subviewport.md) of its children manually.

----

[int](class_int.md) **stretch_shrink** = `1` [🔗](class_subviewportcontainer.md)

- |void| **set_stretch_shrink**(value\: [int](class_int.md))
- [int](class_int.md) **get_stretch_shrink**()

Divides the sub-viewport's effective resolution by this value while preserving its scale. This can be used to speed up rendering.

For example, a 1280×720 sub-viewport with [stretch_shrink](class_subviewportcontainer.md) set to `2` will be rendered at 640×360 while occupying the same size in the container.

**Note:** [stretch](class_subviewportcontainer.md) must be `true` for this property to work.

----

## Method Descriptions

[bool](class_bool.md) **_propagate_input_event**(event\: [InputEvent](class_inputevent.md)) |virtual| |const| [🔗](class_subviewportcontainer.md)

**Experimental:** This method may be changed or removed in future versions.

Virtual method to be implemented by the user. If it returns `true`, the `event` is propagated to [SubViewport](class_subviewport.md) children. Propagation doesn't happen if it returns `false`. If the function is not implemented, all events are propagated to SubViewports.
