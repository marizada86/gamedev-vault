---
title: "GridContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gridcontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gridcontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gridcontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d7404ecc82177e534b0f7c3ab3ca8f8eeefe8513b0dc404c5787f3ba47351e25
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GridContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A container that arranges its child controls in a grid layout.

## Description

**GridContainer** arranges its child controls in a grid layout. The number of columns is specified by the [columns](class_gridcontainer.md) property, whereas the number of rows depends on how many are needed for the child controls. The number of rows and columns is preserved for every size of the container.

**Note:** **GridContainer** only works with child nodes inheriting from [Control](class_control.md). It won't rearrange child nodes inheriting from [Node2D](class_node2d.md).

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

- [Operating System Testing Demo](https://store.godotengine.org/asset/godot-foundation/operating-system-testing-demo/)

## Properties

| [int](class_int.md) | [columns](class_gridcontainer.md) | `1` |
| --- | --- | --- |

## Theme Properties

| [int](class_int.md) | [h_separation](class_gridcontainer.md) | `4` |
| --- | --- | --- |
| [int](class_int.md) | [v_separation](class_gridcontainer.md) | `4` |

----

## Property Descriptions

[int](class_int.md) **columns** = `1` [🔗](class_gridcontainer.md)

- |void| **set_columns**(value\: [int](class_int.md))
- [int](class_int.md) **get_columns**()

The number of columns in the **GridContainer**. If modified, **GridContainer** reorders its Control-derived children to accommodate the new layout.

----

## Theme Property Descriptions

[int](class_int.md) **h_separation** = `4` [🔗](class_gridcontainer.md)

The horizontal separation of child nodes.

----

[int](class_int.md) **v_separation** = `4` [🔗](class_gridcontainer.md)

The vertical separation of child nodes.
