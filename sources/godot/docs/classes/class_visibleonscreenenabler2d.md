---
title: "VisibleOnScreenEnabler2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visibleonscreenenabler2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visibleonscreenenabler2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visibleonscreenenabler2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0341fd4da732835809f6a1941e43c3f02970a4ed73aa82fc688d248c46e80a3e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisibleOnScreenEnabler2D

**Inherits:** [VisibleOnScreenNotifier2D](class_visibleonscreennotifier2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A rectangular region of 2D space that, when visible on screen, enables a target node.

## Description

**VisibleOnScreenEnabler2D** contains a rectangular region of 2D space and a target node. The target node will be automatically enabled (via its [Node.process_mode](class_node.md) property) when any part of this region becomes visible on the screen, and automatically disabled otherwise. This can for example be used to activate enemies only when the player approaches them.

See [VisibleOnScreenNotifier2D](class_visibleonscreennotifier2d.md) if you only want to be notified when the region is visible on screen.

**Note:** **VisibleOnScreenEnabler2D** uses the render culling code to determine whether it's visible on screen, so it won't function unless [CanvasItem.visible](class_canvasitem.md) is set to `true`.

## Properties

| [EnableMode](class_visibleonscreenenabler2d.md) | [enable_mode](class_visibleonscreenenabler2d.md) | `0` |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [enable_node_path](class_visibleonscreenenabler2d.md) | `NodePath("..")` |

----

## Enumerations

enum **EnableMode**: [🔗](class_visibleonscreenenabler2d.md)

[EnableMode](class_visibleonscreenenabler2d.md) **ENABLE_MODE_INHERIT** = `0`

Corresponds to [Node.PROCESS_MODE_INHERIT](class_node.md).

[EnableMode](class_visibleonscreenenabler2d.md) **ENABLE_MODE_ALWAYS** = `1`

Corresponds to [Node.PROCESS_MODE_ALWAYS](class_node.md).

[EnableMode](class_visibleonscreenenabler2d.md) **ENABLE_MODE_WHEN_PAUSED** = `2`

Corresponds to [Node.PROCESS_MODE_WHEN_PAUSED](class_node.md).

----

## Property Descriptions

[EnableMode](class_visibleonscreenenabler2d.md) **enable_mode** = `0` [🔗](class_visibleonscreenenabler2d.md)

- |void| **set_enable_mode**(value\: [EnableMode](class_visibleonscreenenabler2d.md))
- [EnableMode](class_visibleonscreenenabler2d.md) **get_enable_mode**()

Determines how the target node is enabled. Corresponds to [ProcessMode](class_node.md). When the node is disabled, it always uses [Node.PROCESS_MODE_DISABLED](class_node.md).

----

[NodePath](class_nodepath.md) **enable_node_path** = `NodePath("..")` [🔗](class_visibleonscreenenabler2d.md)

- |void| **set_enable_node_path**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_enable_node_path**()

The path to the target node, relative to the **VisibleOnScreenEnabler2D**. The target node is cached; it's only assigned when setting this property (if the **VisibleOnScreenEnabler2D** is inside the scene tree) and every time the **VisibleOnScreenEnabler2D** enters the scene tree. If the path is empty, no node will be affected. If the path is invalid, an error is also generated.
