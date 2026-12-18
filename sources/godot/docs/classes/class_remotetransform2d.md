---
title: "RemoteTransform2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_remotetransform2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_remotetransform2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_remotetransform2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a4d968d5c30e7bc6cb8bc3a78913a09ac8d90345503d8d7924ed179bf980368
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RemoteTransform2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

RemoteTransform2D pushes its own [Transform2D](class_transform2d.md) to another [Node2D](class_node2d.md) derived node in the scene.

## Description

RemoteTransform2D pushes its own [Transform2D](class_transform2d.md) to another [Node2D](class_node2d.md) derived node (called the remote node) in the scene.

It can be set to update another node's position, rotation and/or scale. It can use either global or local coordinates.

## Properties

| [NodePath](class_nodepath.md) | [remote_path](class_remotetransform2d.md) | `NodePath("")` |
| --- | --- | --- |
| [bool](class_bool.md) | [update_position](class_remotetransform2d.md) | `true` |
| [bool](class_bool.md) | [update_rotation](class_remotetransform2d.md) | `true` |
| [bool](class_bool.md) | [update_scale](class_remotetransform2d.md) | `true` |
| [bool](class_bool.md) | [use_global_coordinates](class_remotetransform2d.md) | `true` |

## Methods

| \|void\| | [force_update_cache](class_remotetransform2d.md)() |
| --- | --- |

----

## Property Descriptions

[NodePath](class_nodepath.md) **remote_path** = `NodePath("")` [🔗](class_remotetransform2d.md)

- |void| **set_remote_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_remote_node**()

The [NodePath](class_nodepath.md) to the remote node, relative to the RemoteTransform2D's position in the scene.

----

[bool](class_bool.md) **update_position** = `true` [🔗](class_remotetransform2d.md)

- |void| **set_update_position**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_update_position**()

If `true`, the remote node's position is updated.

----

[bool](class_bool.md) **update_rotation** = `true` [🔗](class_remotetransform2d.md)

- |void| **set_update_rotation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_update_rotation**()

If `true`, the remote node's rotation is updated.

----

[bool](class_bool.md) **update_scale** = `true` [🔗](class_remotetransform2d.md)

- |void| **set_update_scale**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_update_scale**()

If `true`, the remote node's scale is updated.

----

[bool](class_bool.md) **use_global_coordinates** = `true` [🔗](class_remotetransform2d.md)

- |void| **set_use_global_coordinates**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_global_coordinates**()

If `true`, global coordinates are used. If `false`, local coordinates are used.

----

## Method Descriptions

|void| **force_update_cache**() [🔗](class_remotetransform2d.md)

**RemoteTransform2D** caches the remote node. It may not notice if the remote node disappears; [force_update_cache()](class_remotetransform2d.md) forces it to update the cache again.
