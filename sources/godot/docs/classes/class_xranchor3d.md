---
title: "XRAnchor3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xranchor3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xranchor3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xranchor3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a82fd15767cf15fbc9dd6d9776bd21032d5d3da2a95e962e59ddd9f2fa4ec178
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRAnchor3D

**Inherits:** [XRNode3D](class_xrnode3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

An anchor point in AR space.

## Description

The **XRAnchor3D** point is an [XRNode3D](class_xrnode3d.md) that maps a real world location identified by the AR platform to a position within the game world. For example, as long as plane detection in ARKit is on, ARKit will identify and update the position of planes (tables, floors, etc.) and create anchors for them.

This node is mapped to one of the anchors through its unique ID. When you receive a signal that a new anchor is available, you should add this node to your scene for that anchor. You can predefine nodes and set the ID; the nodes will simply remain on `(0, 0, 0)` until a plane is recognized.

Keep in mind that, as long as plane detection is enabled, the size, placing and orientation of an anchor will be updated as the detection logic learns more about the real world out there especially if only part of the surface is in view.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Methods

| [Plane](class_plane.md) | [get_plane](class_xranchor3d.md)() \|const\| |
| --- | --- |
| [Vector3](class_vector3.md) | [get_size](class_xranchor3d.md)() \|const\| |

----

## Method Descriptions

[Plane](class_plane.md) **get_plane**() |const| [🔗](class_xranchor3d.md)

Returns a plane aligned with our anchor; handy for intersection testing.

----

[Vector3](class_vector3.md) **get_size**() |const| [🔗](class_xranchor3d.md)

Returns the estimated size of the plane that was detected. Say when the anchor relates to a table in the real world, this is the estimated size of the surface of that table.
