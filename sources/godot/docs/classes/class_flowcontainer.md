---
title: "FlowContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_flowcontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_flowcontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_flowcontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e7a20e3badf1da532ca087ac55bb4bd9ed511137ec6cb3a91a29e7dad4d4532a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FlowContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [HFlowContainer](class_hflowcontainer.md), [VFlowContainer](class_vflowcontainer.md)

A container that arranges its child controls horizontally or vertically and wraps them around at the borders.

## Description

A container that arranges its child controls horizontally or vertically and wraps them around at the borders. This is similar to how text in a book wraps around when no more words can fit on a line.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [AlignmentMode](class_flowcontainer.md) | [alignment](class_flowcontainer.md) | `0` |
| --- | --- | --- |
| [LastWrapAlignmentMode](class_flowcontainer.md) | [last_wrap_alignment](class_flowcontainer.md) | `0` |
| [bool](class_bool.md) | [reverse_fill](class_flowcontainer.md) | `false` |
| [bool](class_bool.md) | [vertical](class_flowcontainer.md) | `false` |

## Methods

| [int](class_int.md) | [get_line_count](class_flowcontainer.md)() \|const\| |
| --- | --- |

## Theme Properties

| [int](class_int.md) | [h_separation](class_flowcontainer.md) | `4` |
| --- | --- | --- |
| [int](class_int.md) | [v_separation](class_flowcontainer.md) | `4` |

----

## Enumerations

enum **AlignmentMode**: [🔗](class_flowcontainer.md)

[AlignmentMode](class_flowcontainer.md) **ALIGNMENT_BEGIN** = `0`

The child controls will be arranged at the beginning of the container, i.e. top if orientation is vertical, left if orientation is horizontal (right for RTL layout).

[AlignmentMode](class_flowcontainer.md) **ALIGNMENT_CENTER** = `1`

The child controls will be centered in the container.

[AlignmentMode](class_flowcontainer.md) **ALIGNMENT_END** = `2`

The child controls will be arranged at the end of the container, i.e. bottom if orientation is vertical, right if orientation is horizontal (left for RTL layout).

----

enum **LastWrapAlignmentMode**: [🔗](class_flowcontainer.md)

[LastWrapAlignmentMode](class_flowcontainer.md) **LAST_WRAP_ALIGNMENT_INHERIT** = `0`

The last partially filled row or column will wrap aligned to the previous row or column in accordance with [alignment](class_flowcontainer.md).

[LastWrapAlignmentMode](class_flowcontainer.md) **LAST_WRAP_ALIGNMENT_BEGIN** = `1`

The last partially filled row or column will wrap aligned to the beginning of the previous row or column.

[LastWrapAlignmentMode](class_flowcontainer.md) **LAST_WRAP_ALIGNMENT_CENTER** = `2`

The last partially filled row or column will wrap aligned to the center of the previous row or column.

[LastWrapAlignmentMode](class_flowcontainer.md) **LAST_WRAP_ALIGNMENT_END** = `3`

The last partially filled row or column will wrap aligned to the end of the previous row or column.

----

## Property Descriptions

[AlignmentMode](class_flowcontainer.md) **alignment** = `0` [🔗](class_flowcontainer.md)

- |void| **set_alignment**(value\: [AlignmentMode](class_flowcontainer.md))
- [AlignmentMode](class_flowcontainer.md) **get_alignment**()

The alignment of the container's children (must be one of [ALIGNMENT_BEGIN](class_flowcontainer.md), [ALIGNMENT_CENTER](class_flowcontainer.md), or [ALIGNMENT_END](class_flowcontainer.md)).

----

[LastWrapAlignmentMode](class_flowcontainer.md) **last_wrap_alignment** = `0` [🔗](class_flowcontainer.md)

- |void| **set_last_wrap_alignment**(value\: [LastWrapAlignmentMode](class_flowcontainer.md))
- [LastWrapAlignmentMode](class_flowcontainer.md) **get_last_wrap_alignment**()

The wrap behavior of the last, partially filled row or column (must be one of [LAST_WRAP_ALIGNMENT_INHERIT](class_flowcontainer.md), [LAST_WRAP_ALIGNMENT_BEGIN](class_flowcontainer.md), [LAST_WRAP_ALIGNMENT_CENTER](class_flowcontainer.md), or [LAST_WRAP_ALIGNMENT_END](class_flowcontainer.md)).

----

[bool](class_bool.md) **reverse_fill** = `false` [🔗](class_flowcontainer.md)

- |void| **set_reverse_fill**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_reverse_fill**()

If `true`, reverses fill direction. Horizontal **FlowContainer**s will fill rows bottom to top, vertical **FlowContainer**s will fill columns right to left.

When using a vertical **FlowContainer** with a right to left [Control.layout_direction](class_control.md), columns will fill left to right instead.

----

[bool](class_bool.md) **vertical** = `false` [🔗](class_flowcontainer.md)

- |void| **set_vertical**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_vertical**()

If `true`, the **FlowContainer** will arrange its children vertically, rather than horizontally.

Can't be changed when using [HFlowContainer](class_hflowcontainer.md) and [VFlowContainer](class_vflowcontainer.md).

----

## Method Descriptions

[int](class_int.md) **get_line_count**() |const| [🔗](class_flowcontainer.md)

Returns the current line count.

----

## Theme Property Descriptions

[int](class_int.md) **h_separation** = `4` [🔗](class_flowcontainer.md)

The horizontal separation of child nodes.

----

[int](class_int.md) **v_separation** = `4` [🔗](class_flowcontainer.md)

The vertical separation of child nodes.
