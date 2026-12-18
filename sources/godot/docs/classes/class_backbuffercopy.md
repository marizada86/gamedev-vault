---
title: "BackBufferCopy"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_backbuffercopy.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_backbuffercopy.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_backbuffercopy.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 573f8131d23cca9bb9dae532c67a14031a92846d4763578046d60679cb772b02
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BackBufferCopy

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node that copies a region of the screen to a buffer for access in shader code.

## Description

Node for back-buffering the currently-displayed screen. The region defined in the **BackBufferCopy** node is buffered with the content of the screen it covers, or the entire screen according to the [copy_mode](class_backbuffercopy.md). It can be accessed in shader scripts using the screen texture (i.e. a uniform sampler with `hint_screen_texture`).

**Note:** Since this node inherits from [Node2D](class_node2d.md) (and not [Control](class_control.md)), anchors and margins won't apply to child [Control](class_control.md)-derived nodes. This can be problematic when resizing the window. To avoid this, add [Control](class_control.md)-derived nodes as *siblings* to the **BackBufferCopy** node instead of adding them as children.

## Tutorials

- [Screen-reading shaders](../tutorials/shaders/screen-reading_shaders.md)

## Properties

| [CopyMode](class_backbuffercopy.md) | [copy_mode](class_backbuffercopy.md) | `1` |
| --- | --- | --- |
| [Rect2](class_rect2.md) | [rect](class_backbuffercopy.md) | `Rect2(-100, -100, 200, 200)` |

----

## Enumerations

enum **CopyMode**: [🔗](class_backbuffercopy.md)

[CopyMode](class_backbuffercopy.md) **COPY_MODE_DISABLED** = `0`

Disables the buffering mode. This means the **BackBufferCopy** node will directly use the portion of screen it covers.

[CopyMode](class_backbuffercopy.md) **COPY_MODE_RECT** = `1`

**BackBufferCopy** buffers a rectangular region.

[CopyMode](class_backbuffercopy.md) **COPY_MODE_VIEWPORT** = `2`

**BackBufferCopy** buffers the entire screen.

----

## Property Descriptions

[CopyMode](class_backbuffercopy.md) **copy_mode** = `1` [🔗](class_backbuffercopy.md)

- |void| **set_copy_mode**(value\: [CopyMode](class_backbuffercopy.md))
- [CopyMode](class_backbuffercopy.md) **get_copy_mode**()

Buffer mode.

----

[Rect2](class_rect2.md) **rect** = `Rect2(-100, -100, 200, 200)` [🔗](class_backbuffercopy.md)

- |void| **set_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_rect**()

The area covered by the **BackBufferCopy**. Only used if [copy_mode](class_backbuffercopy.md) is [COPY_MODE_RECT](class_backbuffercopy.md).
