---
title: "XROrigin3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrorigin3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrorigin3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrorigin3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ec1363e771ef63ceb064de05f4092a3838b808ae529e8257fdb980cf1e999a94
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XROrigin3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

The origin point in AR/VR.

## Description

This is a special node within the AR/VR system that maps the physical location of the center of our tracking space to the virtual location within our game world.

Multiple origin points can be added to the scene tree, but only one can used at a time. All the [XRCamera3D](class_xrcamera3d.md), [XRController3D](class_xrcontroller3d.md), and [XRAnchor3D](class_xranchor3d.md) nodes should be direct children of this node for spatial tracking to work correctly.

It is the position of this node that you update when your character needs to move through your game world while we're not moving in the real world. Movement in the real world is always in relation to this origin point.

For example, if your character is driving a car, the **XROrigin3D** node should be a child node of this car. Or, if you're implementing a teleport system to move your character, you should change the position of this node.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [bool](class_bool.md) | [current](class_xrorigin3d.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [world_scale](class_xrorigin3d.md) | `1.0` |

----

## Property Descriptions

[bool](class_bool.md) **current** = `false` [🔗](class_xrorigin3d.md)

- |void| **set_current**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_current**()

If `true`, this origin node is currently being used by the [XRServer](class_xrserver.md). Only one origin point can be used at a time.

----

[float](class_float.md) **world_scale** = `1.0` [🔗](class_xrorigin3d.md)

- |void| **set_world_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_world_scale**()

The scale of the game world compared to the real world. This is the same as [XRServer.world_scale](class_xrserver.md). By default, most AR/VR platforms assume that 1 game unit corresponds to 1 real world meter.
