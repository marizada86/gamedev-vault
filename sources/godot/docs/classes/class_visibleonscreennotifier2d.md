---
title: "VisibleOnScreenNotifier2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visibleonscreennotifier2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visibleonscreennotifier2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visibleonscreennotifier2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aff66c5eba4d11a74a46f5e0896113411fee02aa1fa93b93840504feeb119c9c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisibleOnScreenNotifier2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [VisibleOnScreenEnabler2D](class_visibleonscreenenabler2d.md)

A rectangular region of 2D space that detects whether it is visible on screen.

## Description

**VisibleOnScreenNotifier2D** represents a rectangular region of 2D space. When any part of this region becomes visible on screen or in a viewport, it will emit a [screen_entered](class_visibleonscreennotifier2d.md) signal, and likewise it will emit a [screen_exited](class_visibleonscreennotifier2d.md) signal when no part of it remains visible.

If you want a node to be enabled automatically when this region is visible on screen, use [VisibleOnScreenEnabler2D](class_visibleonscreenenabler2d.md).

**Note:** **VisibleOnScreenNotifier2D** uses the render culling code to determine whether it's visible on screen, so it won't function unless [CanvasItem.visible](class_canvasitem.md) is set to `true`.

## Tutorials

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

## Properties

| [Rect2](class_rect2.md) | [rect](class_visibleonscreennotifier2d.md) | `Rect2(-10, -10, 20, 20)` |
| --- | --- | --- |
| [bool](class_bool.md) | [show_rect](class_visibleonscreennotifier2d.md) | `true` |

## Methods

| [bool](class_bool.md) | [is_on_screen](class_visibleonscreennotifier2d.md)() \|const\| |
| --- | --- |

----

## Signals

**screen_entered**() [🔗](class_visibleonscreennotifier2d.md)

Emitted when the VisibleOnScreenNotifier2D enters the screen.

----

**screen_exited**() [🔗](class_visibleonscreennotifier2d.md)

Emitted when the VisibleOnScreenNotifier2D exits the screen.

----

## Property Descriptions

[Rect2](class_rect2.md) **rect** = `Rect2(-10, -10, 20, 20)` [🔗](class_visibleonscreennotifier2d.md)

- |void| **set_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_rect**()

The VisibleOnScreenNotifier2D's bounding rectangle.

----

[bool](class_bool.md) **show_rect** = `true` [🔗](class_visibleonscreennotifier2d.md)

- |void| **set_show_rect**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_showing_rect**()

If `true`, shows the rectangle area of [rect](class_visibleonscreennotifier2d.md) in the editor with a translucent magenta fill. Unlike changing the visibility of the VisibleOnScreenNotifier2D, this does not affect the screen culling detection.

----

## Method Descriptions

[bool](class_bool.md) **is_on_screen**() |const| [🔗](class_visibleonscreennotifier2d.md)

If `true`, the bounding rectangle is on the screen.

**Note:** It takes one frame for the **VisibleOnScreenNotifier2D**'s visibility to be determined once added to the scene tree, so this method will always return `false` right after it is instantiated, before the draw pass.
