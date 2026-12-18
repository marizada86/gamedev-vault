---
title: "OpenXRPlaneTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrplanetracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrplanetracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrplanetracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c8a00fdbb7c5f7540e44ad8187f0884fc5467f10198ec460f135384d37e162ef
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRPlaneTracker

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialEntityTracker](class_openxrspatialentitytracker.md) **<** [XRPositionalTracker](class_xrpositionaltracker.md) **<** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Spatial entity tracker for our spatial entity plane tracking extension.

## Description

Spatial entity tracker for our OpenXR spatial entity plane tracking extension. These trackers identify entities in our real space such as walls, floors, tables, etc. and map their location to our virtual space.

## Properties

| [Vector2](class_vector2.md) | [bounds_size](class_openxrplanetracker.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) | [plane_alignment](class_openxrplanetracker.md) | `0` |
| [String](class_string.md) | [plane_label](class_openxrplanetracker.md) | `""` |

## Methods

| \|void\| | [clear_mesh_data](class_openxrplanetracker.md)() |
| --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [get_indices](class_openxrplanetracker.md)() \|const\| |
| [Mesh](class_mesh.md) | [get_mesh](class_openxrplanetracker.md)() |
| [Transform3D](class_transform3d.md) | [get_mesh_offset](class_openxrplanetracker.md)() \|const\| |
| [Shape3D](class_shape3d.md) | [get_shape](class_openxrplanetracker.md)(thickness\: [float](class_float.md) = 0.01) |
| [PackedVector2Array](class_packedvector2array.md) | [get_vertices](class_openxrplanetracker.md)() \|const\| |
| \|void\| | [set_mesh_data](class_openxrplanetracker.md)(origin\: [Transform3D](class_transform3d.md), vertices\: [PackedVector2Array](class_packedvector2array.md), indices\: [PackedInt32Array](class_packedint32array.md) = PackedInt32Array()) |

----

## Signals

**mesh_changed**() [🔗](class_openxrplanetracker.md)

Emitted when our mesh data has changed the mesh instance and collision needs to be updated.

----

## Property Descriptions

[Vector2](class_vector2.md) **bounds_size** = `Vector2(0, 0)` [🔗](class_openxrplanetracker.md)

- |void| **set_bounds_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_bounds_size**()

The bounding size of the plane. This is a 2D size.

----

[PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) **plane_alignment** = `0` [🔗](class_openxrplanetracker.md)

- |void| **set_plane_alignment**(value\: [PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md))
- [PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) **get_plane_alignment**()

The main alignment in space of this plane.

----

[String](class_string.md) **plane_label** = `""` [🔗](class_openxrplanetracker.md)

- |void| **set_plane_label**(value\: [String](class_string.md))
- [String](class_string.md) **get_plane_label**()

The semantic label for this plane.

----

## Method Descriptions

|void| **clear_mesh_data**() [🔗](class_openxrplanetracker.md)

Clears the mesh data for this tracker. You should only call this if you are handling your own discovery logic.

----

[PackedInt32Array](class_packedint32array.md) **get_indices**() |const| [🔗](class_openxrplanetracker.md)

Gets the index data for the mesh.

----

[Mesh](class_mesh.md) **get_mesh**() [🔗](class_openxrplanetracker.md)

Gets a mesh created from either the mesh data or from our bounding size for this plane. This mesh is cached and will return the same resource when called while vertex and index data remains unchanged.

----

[Transform3D](class_transform3d.md) **get_mesh_offset**() |const| [🔗](class_openxrplanetracker.md)

Gets the transform by which to offset the mesh and collision shape from our pose to display these correctly.

----

[Shape3D](class_shape3d.md) **get_shape**(thickness\: [float](class_float.md) = 0.01) [🔗](class_openxrplanetracker.md)

Gets a collision shape built either from the mesh data or from our bounding size for this plane.

----

[PackedVector2Array](class_packedvector2array.md) **get_vertices**() |const| [🔗](class_openxrplanetracker.md)

Gets the vertex data for the mesh.

----

|void| **set_mesh_data**(origin\: [Transform3D](class_transform3d.md), vertices\: [PackedVector2Array](class_packedvector2array.md), indices\: [PackedInt32Array](class_packedint32array.md) = PackedInt32Array()) [🔗](class_openxrplanetracker.md)

Sets the mesh data for this plane. You should only call this if you are handling your own discovery logic.
