---
title: "Path2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_path2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_path2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_path2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd1c5fd441656fae59003912886133bc8debbcab7ebd5df733001f3aa34132e2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Path2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Contains a [Curve2D](class_curve2d.md) path for [PathFollow2D](class_pathfollow2d.md) nodes to follow.

## Description

Can have [PathFollow2D](class_pathfollow2d.md) child nodes moving along the [Curve2D](class_curve2d.md). See [PathFollow2D](class_pathfollow2d.md) for more information on usage.

**Note:** The path is considered as relative to the moved nodes (children of [PathFollow2D](class_pathfollow2d.md)). As such, the curve should usually start with a zero vector (`(0, 0)`).

## Properties

| [Curve2D](class_curve2d.md) | [curve](class_path2d.md) |
| --- | --- |

----

## Property Descriptions

[Curve2D](class_curve2d.md) **curve** [🔗](class_path2d.md)

- |void| **set_curve**(value\: [Curve2D](class_curve2d.md))
- [Curve2D](class_curve2d.md) **get_curve**()

A [Curve2D](class_curve2d.md) describing the path.
