---
title: "GraphElement"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_graphelement.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_graphelement.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_graphelement.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 770af8903f94776ba82eb94f57dda97292a450fb434f701d6b41163a05e14717
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GraphElement

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [GraphFrame](class_graphframe.md), [GraphNode](class_graphnode.md)

A container that represents a basic element that can be placed inside a [GraphEdit](class_graphedit.md) control.

## Description

**GraphElement** allows to create custom elements for a [GraphEdit](class_graphedit.md) graph. By default such elements can be selected, resized, and repositioned, but they cannot be connected. For a graph element that allows for connections see [GraphNode](class_graphnode.md).

## Properties

| [bool](class_bool.md) | [draggable](class_graphelement.md) | `true` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [position_offset](class_graphelement.md) | `Vector2(0, 0)` |
| [bool](class_bool.md) | [resizable](class_graphelement.md) | `false` |
| [bool](class_bool.md) | [scaling_menus](class_graphelement.md) | `false` |
| [bool](class_bool.md) | [selectable](class_graphelement.md) | `true` |
| [bool](class_bool.md) | [selected](class_graphelement.md) | `false` |

## Theme Properties

| [Texture2D](class_texture2d.md) | [resizer](class_graphelement.md) |
| --- | --- |

----

## Signals

**delete_request**() [🔗](class_graphelement.md)

Emitted when removing the GraphElement is requested.

----

**dragged**(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md)) [🔗](class_graphelement.md)

Emitted when the GraphElement is dragged.

----

**node_deselected**() [🔗](class_graphelement.md)

Emitted when the GraphElement is deselected.

----

**node_selected**() [🔗](class_graphelement.md)

Emitted when the GraphElement is selected.

----

**position_offset_changed**() [🔗](class_graphelement.md)

Emitted when the GraphElement is moved.

----

**raise_request**() [🔗](class_graphelement.md)

Emitted when displaying the GraphElement over other ones is requested. Happens on focusing (clicking into) the GraphElement.

----

**resize_end**(new_size\: [Vector2](class_vector2.md)) [🔗](class_graphelement.md)

Emitted when releasing the mouse button after dragging the resizer handle (see [resizable](class_graphelement.md)).

----

**resize_request**(new_size\: [Vector2](class_vector2.md)) [🔗](class_graphelement.md)

Emitted when resizing the GraphElement is requested. Happens on dragging the resizer handle (see [resizable](class_graphelement.md)).

----

## Property Descriptions

[bool](class_bool.md) **draggable** = `true` [🔗](class_graphelement.md)

- |void| **set_draggable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draggable**()

If `true`, the user can drag the GraphElement.

----

[Vector2](class_vector2.md) **position_offset** = `Vector2(0, 0)` [🔗](class_graphelement.md)

- |void| **set_position_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_position_offset**()

The offset of the GraphElement, relative to the scroll offset of the [GraphEdit](class_graphedit.md).

----

[bool](class_bool.md) **resizable** = `false` [🔗](class_graphelement.md)

- |void| **set_resizable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_resizable**()

If `true`, the user can resize the GraphElement.

**Note:** Dragging the handle will only emit the [resize_request](class_graphelement.md) and [resize_end](class_graphelement.md) signals, the GraphElement needs to be resized manually.

----

[bool](class_bool.md) **scaling_menus** = `false` [🔗](class_graphelement.md)

- |void| **set_scaling_menus**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scaling_menus**()

If `true`, [PopupMenu](class_popupmenu.md)s that are descendants of the GraphElement are scaled with the [GraphEdit](class_graphedit.md) zoom.

----

[bool](class_bool.md) **selectable** = `true` [🔗](class_graphelement.md)

- |void| **set_selectable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_selectable**()

If `true`, the user can select the GraphElement.

----

[bool](class_bool.md) **selected** = `false` [🔗](class_graphelement.md)

- |void| **set_selected**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_selected**()

If `true`, the GraphElement is selected.

----

## Theme Property Descriptions

[Texture2D](class_texture2d.md) **resizer** [🔗](class_graphelement.md)

The icon used for the resizer, visible when [resizable](class_graphelement.md) is enabled.
