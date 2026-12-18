---
title: "BoxContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_boxcontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_boxcontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_boxcontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b3eb24a6b95d09eea06c2dfef236e614018f6e080a68f345aa4df1866fd8d8da
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoxContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [HBoxContainer](class_hboxcontainer.md), [VBoxContainer](class_vboxcontainer.md)

A container that arranges its child controls horizontally or vertically.

## Description

A container that arranges its child controls horizontally or vertically, rearranging them automatically when their minimum size changes.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [AlignmentMode](class_boxcontainer.md) | [alignment](class_boxcontainer.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [reverse_sort](class_boxcontainer.md) | `false` |
| [bool](class_bool.md) | [vertical](class_boxcontainer.md) | `false` |

## Methods

| [Control](class_control.md) | [add_spacer](class_boxcontainer.md)(begin\: [bool](class_bool.md)) |
| --- | --- |

## Theme Properties

| [int](class_int.md) | [separation](class_boxcontainer.md) | `4` |
| --- | --- | --- |

----

## Enumerations

enum **AlignmentMode**: [🔗](class_boxcontainer.md)

[AlignmentMode](class_boxcontainer.md) **ALIGNMENT_BEGIN** = `0`

The child controls will be arranged at the beginning of the container, i.e. top if orientation is vertical, left if orientation is horizontal (right for RTL layout).

[AlignmentMode](class_boxcontainer.md) **ALIGNMENT_CENTER** = `1`

The child controls will be centered in the container.

[AlignmentMode](class_boxcontainer.md) **ALIGNMENT_END** = `2`

The child controls will be arranged at the end of the container, i.e. bottom if orientation is vertical, right if orientation is horizontal (left for RTL layout).

----

## Property Descriptions

[AlignmentMode](class_boxcontainer.md) **alignment** = `0` [🔗](class_boxcontainer.md)

- |void| **set_alignment**(value\: [AlignmentMode](class_boxcontainer.md))
- [AlignmentMode](class_boxcontainer.md) **get_alignment**()

The alignment of the container's children (must be one of [ALIGNMENT_BEGIN](class_boxcontainer.md), [ALIGNMENT_CENTER](class_boxcontainer.md), or [ALIGNMENT_END](class_boxcontainer.md)).

----

[bool](class_bool.md) **reverse_sort** = `false` [🔗](class_boxcontainer.md)

- |void| **set_reverse_sort**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_reverse_sort**()

If `true`, the **BoxContainer** will arrange its children in reverse order.

----

[bool](class_bool.md) **vertical** = `false` [🔗](class_boxcontainer.md)

- |void| **set_vertical**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_vertical**()

If `true`, the **BoxContainer** will arrange its children vertically, rather than horizontally.

Can't be changed when using [HBoxContainer](class_hboxcontainer.md) and [VBoxContainer](class_vboxcontainer.md).

----

## Method Descriptions

[Control](class_control.md) **add_spacer**(begin\: [bool](class_bool.md)) [🔗](class_boxcontainer.md)

Adds a [Control](class_control.md) node to the box as a spacer. If `begin` is `true`, it will insert the [Control](class_control.md) node in front of all other children.

----

## Theme Property Descriptions

[int](class_int.md) **separation** = `4` [🔗](class_boxcontainer.md)

The space between the **BoxContainer**'s elements, in pixels.
