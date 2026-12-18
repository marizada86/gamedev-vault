---
title: "AspectRatioContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_aspectratiocontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_aspectratiocontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_aspectratiocontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2cf2d71d38d0738adfd2f7de402efd0ac4f2396f2009907713015502e6a43402
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AspectRatioContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A container that preserves the proportions of its child controls.

## Description

A container type that arranges its child controls in a way that preserves their proportions automatically when the container is resized. Useful when a container has a dynamic size and the child nodes must adjust their sizes accordingly without losing their aspect ratios.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [AlignmentMode](class_aspectratiocontainer.md) | [alignment_horizontal](class_aspectratiocontainer.md) | `1` |
| --- | --- | --- |
| [AlignmentMode](class_aspectratiocontainer.md) | [alignment_vertical](class_aspectratiocontainer.md) | `1` |
| [float](class_float.md) | [ratio](class_aspectratiocontainer.md) | `1.0` |
| [StretchMode](class_aspectratiocontainer.md) | [stretch_mode](class_aspectratiocontainer.md) | `2` |

----

## Enumerations

enum **StretchMode**: [🔗](class_aspectratiocontainer.md)

[StretchMode](class_aspectratiocontainer.md) **STRETCH_WIDTH_CONTROLS_HEIGHT** = `0`

The height of child controls is automatically adjusted based on the width of the container.

[StretchMode](class_aspectratiocontainer.md) **STRETCH_HEIGHT_CONTROLS_WIDTH** = `1`

The width of child controls is automatically adjusted based on the height of the container.

[StretchMode](class_aspectratiocontainer.md) **STRETCH_FIT** = `2`

The bounding rectangle of child controls is automatically adjusted to fit inside the container while keeping the aspect ratio.

[StretchMode](class_aspectratiocontainer.md) **STRETCH_COVER** = `3`

The width and height of child controls is automatically adjusted to make their bounding rectangle cover the entire area of the container while keeping the aspect ratio.

When the bounding rectangle of child controls exceed the container's size and [Control.clip_contents](class_control.md) is enabled, this allows to show only the container's area restricted by its own bounding rectangle.

----

enum **AlignmentMode**: [🔗](class_aspectratiocontainer.md)

[AlignmentMode](class_aspectratiocontainer.md) **ALIGNMENT_BEGIN** = `0`

Aligns child controls with the beginning (left or top) of the container.

[AlignmentMode](class_aspectratiocontainer.md) **ALIGNMENT_CENTER** = `1`

Aligns child controls with the center of the container.

[AlignmentMode](class_aspectratiocontainer.md) **ALIGNMENT_END** = `2`

Aligns child controls with the end (right or bottom) of the container.

----

## Property Descriptions

[AlignmentMode](class_aspectratiocontainer.md) **alignment_horizontal** = `1` [🔗](class_aspectratiocontainer.md)

- |void| **set_alignment_horizontal**(value\: [AlignmentMode](class_aspectratiocontainer.md))
- [AlignmentMode](class_aspectratiocontainer.md) **get_alignment_horizontal**()

Specifies the horizontal relative position of child controls.

----

[AlignmentMode](class_aspectratiocontainer.md) **alignment_vertical** = `1` [🔗](class_aspectratiocontainer.md)

- |void| **set_alignment_vertical**(value\: [AlignmentMode](class_aspectratiocontainer.md))
- [AlignmentMode](class_aspectratiocontainer.md) **get_alignment_vertical**()

Specifies the vertical relative position of child controls.

----

[float](class_float.md) **ratio** = `1.0` [🔗](class_aspectratiocontainer.md)

- |void| **set_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_ratio**()

The aspect ratio to enforce on child controls. This is the width divided by the height. The ratio depends on the [stretch_mode](class_aspectratiocontainer.md).

----

[StretchMode](class_aspectratiocontainer.md) **stretch_mode** = `2` [🔗](class_aspectratiocontainer.md)

- |void| **set_stretch_mode**(value\: [StretchMode](class_aspectratiocontainer.md))
- [StretchMode](class_aspectratiocontainer.md) **get_stretch_mode**()

The stretch mode used to align child controls.
