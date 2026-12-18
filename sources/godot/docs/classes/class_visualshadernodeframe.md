---
title: "VisualShaderNodeFrame"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeframe.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeframe.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeframe.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fe4f18ead07059bca248d0f4518ffdb3ae6ab6503c29caba9dc4c843a00a1897
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeFrame

**Inherits:** [VisualShaderNodeResizableBase](class_visualshadernoderesizablebase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeComment](class_visualshadernodecomment.md)

A frame other visual shader nodes can be attached to for better organization.

## Description

A rectangular frame that can be used to group visual shader nodes together to improve organization.

Nodes attached to the frame will move with it when it is dragged and it can automatically resize to enclose all attached nodes.

Its title, description and color can be customized.

## Properties

| [PackedInt32Array](class_packedint32array.md) | [attached_nodes](class_visualshadernodeframe.md) | `PackedInt32Array()` |
| --- | --- | --- |
| [bool](class_bool.md) | [autoshrink](class_visualshadernodeframe.md) | `true` |
| [Color](class_color.md) | [tint_color](class_visualshadernodeframe.md) | `Color(0.3, 0.3, 0.3, 0.75)` |
| [bool](class_bool.md) | [tint_color_enabled](class_visualshadernodeframe.md) | `false` |
| [String](class_string.md) | [title](class_visualshadernodeframe.md) | `"Title"` |

## Methods

| \|void\| | [add_attached_node](class_visualshadernodeframe.md)(node\: [int](class_int.md)) |
| --- | --- |
| \|void\| | [remove_attached_node](class_visualshadernodeframe.md)(node\: [int](class_int.md)) |

----

## Property Descriptions

[PackedInt32Array](class_packedint32array.md) **attached_nodes** = `PackedInt32Array()` [🔗](class_visualshadernodeframe.md)

- |void| **set_attached_nodes**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_attached_nodes**()

The list of nodes attached to the frame.

----

[bool](class_bool.md) **autoshrink** = `true` [🔗](class_visualshadernodeframe.md)

- |void| **set_autoshrink_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_autoshrink_enabled**()

If `true`, the frame will automatically resize to enclose all attached nodes.

----

[Color](class_color.md) **tint_color** = `Color(0.3, 0.3, 0.3, 0.75)` [🔗](class_visualshadernodeframe.md)

- |void| **set_tint_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_tint_color**()

The color of the frame when [tint_color_enabled](class_visualshadernodeframe.md) is `true`.

----

[bool](class_bool.md) **tint_color_enabled** = `false` [🔗](class_visualshadernodeframe.md)

- |void| **set_tint_color_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_tint_color_enabled**()

If `true`, the frame will be tinted with the color specified in [tint_color](class_visualshadernodeframe.md).

----

[String](class_string.md) **title** = `"Title"` [🔗](class_visualshadernodeframe.md)

- |void| **set_title**(value\: [String](class_string.md))
- [String](class_string.md) **get_title**()

The title of the node.

----

## Method Descriptions

|void| **add_attached_node**(node\: [int](class_int.md)) [🔗](class_visualshadernodeframe.md)

Adds a node to the list of nodes attached to the frame. Should not be called directly, use the [VisualShader.attach_node_to_frame()](class_visualshader.md) method instead.

----

|void| **remove_attached_node**(node\: [int](class_int.md)) [🔗](class_visualshadernodeframe.md)

Removes a node from the list of nodes attached to the frame. Should not be called directly, use the [VisualShader.detach_node_from_frame()](class_visualshader.md) method instead.
