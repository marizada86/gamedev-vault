---
title: "VisibleOnScreenNotifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visibleonscreennotifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visibleonscreennotifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visibleonscreennotifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cf46c70412ffff2b716776fb78a2248727917c844a24d90257dbe97ac9940d97
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisibleOnScreenNotifier3D

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [VisibleOnScreenEnabler3D](class_visibleonscreenenabler3d.md)

A box-shaped region of 3D space that detects whether it is visible on screen.

## Description

**VisibleOnScreenNotifier3D** represents a box-shaped region of 3D space. When any part of this region becomes visible on screen or in a [Camera3D](class_camera3d.md)'s view, it will emit a [screen_entered](class_visibleonscreennotifier3d.md) signal, and likewise it will emit a [screen_exited](class_visibleonscreennotifier3d.md) signal when no part of it remains visible.

If you want a node to be enabled automatically when this region is visible on screen, use [VisibleOnScreenEnabler3D](class_visibleonscreenenabler3d.md).

**Note:** **VisibleOnScreenNotifier3D** uses an approximate heuristic that doesn't take walls and other occlusion into account, unless occlusion culling is used. It also won't function unless [Node3D.visible](class_node3d.md) is set to `true`.

## Properties

| [AABB](class_aabb.md) | [aabb](class_visibleonscreennotifier3d.md) | `AABB(-1, -1, -1, 2, 2, 2)` |
| --- | --- | --- |

## Methods

| [bool](class_bool.md) | [is_on_screen](class_visibleonscreennotifier3d.md)() \|const\| |
| --- | --- |

----

## Signals

**screen_entered**() [🔗](class_visibleonscreennotifier3d.md)

Emitted when the **VisibleOnScreenNotifier3D** enters the screen.

----

**screen_exited**() [🔗](class_visibleonscreennotifier3d.md)

Emitted when the **VisibleOnScreenNotifier3D** exits the screen.

----

## Property Descriptions

[AABB](class_aabb.md) **aabb** = `AABB(-1, -1, -1, 2, 2, 2)` [🔗](class_visibleonscreennotifier3d.md)

- |void| **set_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_aabb**()

The **VisibleOnScreenNotifier3D**'s bounding box.

----

## Method Descriptions

[bool](class_bool.md) **is_on_screen**() |const| [🔗](class_visibleonscreennotifier3d.md)

Returns `true` if the bounding box is on the screen.

**Note:** It takes one frame for the **VisibleOnScreenNotifier3D**'s visibility to be assessed once added to the scene tree, so this method will always return `false` right after it is instantiated.
