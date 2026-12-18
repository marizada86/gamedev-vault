---
title: "MeshInstance3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_meshinstance3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_meshinstance3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_meshinstance3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8ac11bdf35000940697d6fd43cd69d5d402f140b940e6972dbd8f14aa0490662
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MeshInstance3D

**Inherits:** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [SoftBody3D](class_softbody3d.md)

Node that instances meshes into a scenario.

## Description

MeshInstance3D is a node that takes a [Mesh](class_mesh.md) resource and adds it to the current scenario by creating an instance of it. This is the class most often used to render 3D geometry and can be used to instance a single [Mesh](class_mesh.md) in many places. This allows reusing geometry, which can save on resources. When a [Mesh](class_mesh.md) has to be instantiated more than thousands of times at close proximity, consider using a [MultiMesh](class_multimesh.md) in a [MultiMeshInstance3D](class_multimeshinstance3d.md) instead.

## Tutorials

- [3D Material Testers Demo](https://store.godotengine.org/asset/godot-foundation/material-testers-demo/)

- [3D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-3d-demo/)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [Mesh](class_mesh.md) | [mesh](class_meshinstance3d.md) |  |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [skeleton](class_meshinstance3d.md) | `NodePath("")` |
| [Skin](class_skin.md) | [skin](class_meshinstance3d.md) |  |

## Methods

| [ArrayMesh](class_arraymesh.md) | [bake_mesh_from_current_blend_shape_mix](class_meshinstance3d.md)(existing\: [ArrayMesh](class_arraymesh.md) = null) |
| --- | --- |
| [ArrayMesh](class_arraymesh.md) | [bake_mesh_from_current_skeleton_pose](class_meshinstance3d.md)(existing\: [ArrayMesh](class_arraymesh.md) = null) |
| \|void\| | [create_convex_collision](class_meshinstance3d.md)(clean\: [bool](class_bool.md) = true, simplify\: [bool](class_bool.md) = false) |
| \|void\| | [create_debug_tangents](class_meshinstance3d.md)() |
| \|void\| | [create_multiple_convex_collisions](class_meshinstance3d.md)(settings\: [MeshConvexDecompositionSettings](class_meshconvexdecompositionsettings.md) = null) |
| \|void\| | [create_trimesh_collision](class_meshinstance3d.md)() |
| [int](class_int.md) | [find_blend_shape_by_name](class_meshinstance3d.md)(name\: [StringName](class_stringname.md)) |
| [Material](class_material.md) | [get_active_material](class_meshinstance3d.md)(surface\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_blend_shape_count](class_meshinstance3d.md)() \|const\| |
| [float](class_float.md) | [get_blend_shape_value](class_meshinstance3d.md)(blend_shape_idx\: [int](class_int.md)) \|const\| |
| [SkinReference](class_skinreference.md) | [get_skin_reference](class_meshinstance3d.md)() \|const\| |
| [Material](class_material.md) | [get_surface_override_material](class_meshinstance3d.md)(surface\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_surface_override_material_count](class_meshinstance3d.md)() \|const\| |
| \|void\| | [set_blend_shape_value](class_meshinstance3d.md)(blend_shape_idx\: [int](class_int.md), value\: [float](class_float.md)) |
| \|void\| | [set_surface_override_material](class_meshinstance3d.md)(surface\: [int](class_int.md), material\: [Material](class_material.md)) |

----

## Property Descriptions

[Mesh](class_mesh.md) **mesh** [🔗](class_meshinstance3d.md)

- |void| **set_mesh**(value\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_mesh**()

The [Mesh](class_mesh.md) resource for the instance.

----

[NodePath](class_nodepath.md) **skeleton** = `NodePath("")` [🔗](class_meshinstance3d.md)

- |void| **set_skeleton_path**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_skeleton_path**()

[NodePath](class_nodepath.md) to the [Skeleton3D](class_skeleton3d.md) associated with the instance.

**Note:** The default value of this property has changed in Godot 4.6. Enable [ProjectSettings.animation/compatibility/default_parent_skeleton_in_mesh_instance_3d](class_projectsettings.md) if the old behavior is needed for compatibility.

----

[Skin](class_skin.md) **skin** [🔗](class_meshinstance3d.md)

- |void| **set_skin**(value\: [Skin](class_skin.md))
- [Skin](class_skin.md) **get_skin**()

The [Skin](class_skin.md) to be used by this instance.

----

## Method Descriptions

[ArrayMesh](class_arraymesh.md) **bake_mesh_from_current_blend_shape_mix**(existing\: [ArrayMesh](class_arraymesh.md) = null) [🔗](class_meshinstance3d.md)

Takes a snapshot from the current [ArrayMesh](class_arraymesh.md) with all blend shapes applied according to their current weights and bakes it to the provided `existing` mesh. If no `existing` mesh is provided a new [ArrayMesh](class_arraymesh.md) is created, baked and returned. Mesh surface materials are not copied.

**Performance:** [Mesh](class_mesh.md) data needs to be received from the GPU, stalling the [RenderingServer](class_renderingserver.md) in the process.

----

[ArrayMesh](class_arraymesh.md) **bake_mesh_from_current_skeleton_pose**(existing\: [ArrayMesh](class_arraymesh.md) = null) [🔗](class_meshinstance3d.md)

Takes a snapshot of the current animated skeleton pose of the skinned mesh and bakes it to the provided `existing` mesh. If no `existing` mesh is provided a new [ArrayMesh](class_arraymesh.md) is created, baked, and returned. Requires a skeleton with a registered skin to work. Blendshapes are ignored. Mesh surface materials are not copied.

**Performance:** [Mesh](class_mesh.md) data needs to be retrieved from the GPU, stalling the [RenderingServer](class_renderingserver.md) in the process.

----

|void| **create_convex_collision**(clean\: [bool](class_bool.md) = true, simplify\: [bool](class_bool.md) = false) [🔗](class_meshinstance3d.md)

This helper creates a [StaticBody3D](class_staticbody3d.md) child node with a [ConvexPolygonShape3D](class_convexpolygonshape3d.md) collision shape calculated from the mesh geometry. It's mainly used for testing.

If `clean` is `true` (default), duplicate and interior vertices are removed automatically. You can set it to `false` to make the process faster if not needed.

If `simplify` is `true`, the geometry can be further simplified to reduce the number of vertices. Disabled by default.

----

|void| **create_debug_tangents**() [🔗](class_meshinstance3d.md)

This helper creates a **MeshInstance3D** child node with gizmos at every vertex calculated from the mesh geometry. It's mainly used for testing.

----

|void| **create_multiple_convex_collisions**(settings\: [MeshConvexDecompositionSettings](class_meshconvexdecompositionsettings.md) = null) [🔗](class_meshinstance3d.md)

This helper creates a [StaticBody3D](class_staticbody3d.md) child node with multiple [ConvexPolygonShape3D](class_convexpolygonshape3d.md) collision shapes calculated from the mesh geometry via convex decomposition. The convex decomposition operation can be controlled with parameters from the optional `settings`.

----

|void| **create_trimesh_collision**() [🔗](class_meshinstance3d.md)

This helper creates a [StaticBody3D](class_staticbody3d.md) child node with a [ConcavePolygonShape3D](class_concavepolygonshape3d.md) collision shape calculated from the mesh geometry. It's mainly used for testing.

----

[int](class_int.md) **find_blend_shape_by_name**(name\: [StringName](class_stringname.md)) [🔗](class_meshinstance3d.md)

Returns the index of the blend shape with the given `name`. Returns `-1` if no blend shape with this name exists, including when [mesh](class_meshinstance3d.md) is `null`.

----

[Material](class_material.md) **get_active_material**(surface\: [int](class_int.md)) |const| [🔗](class_meshinstance3d.md)

Returns the [Material](class_material.md) that will be used by the [Mesh](class_mesh.md) when drawing. This can return the [GeometryInstance3D.material_override](class_geometryinstance3d.md), the surface override [Material](class_material.md) defined in this **MeshInstance3D**, or the surface [Material](class_material.md) defined in the [mesh](class_meshinstance3d.md). For example, if [GeometryInstance3D.material_override](class_geometryinstance3d.md) is used, all surfaces will return the override material.

Returns `null` if no material is active, including when [mesh](class_meshinstance3d.md) is `null`.

----

[int](class_int.md) **get_blend_shape_count**() |const| [🔗](class_meshinstance3d.md)

Returns the number of blend shapes available. Produces an error if [mesh](class_meshinstance3d.md) is `null`.

----

[float](class_float.md) **get_blend_shape_value**(blend_shape_idx\: [int](class_int.md)) |const| [🔗](class_meshinstance3d.md)

Returns the value of the blend shape at the given `blend_shape_idx`. Returns `0.0` and produces an error if [mesh](class_meshinstance3d.md) is `null` or doesn't have a blend shape at that index.

----

[SkinReference](class_skinreference.md) **get_skin_reference**() |const| [🔗](class_meshinstance3d.md)

Returns the internal [SkinReference](class_skinreference.md) containing the skeleton's [RID](class_rid.md) attached to this RID. See also [Resource.get_rid()](class_resource.md), [SkinReference.get_skeleton()](class_skinreference.md), and [RenderingServer.instance_attach_skeleton()](class_renderingserver.md).

----

[Material](class_material.md) **get_surface_override_material**(surface\: [int](class_int.md)) |const| [🔗](class_meshinstance3d.md)

Returns the override [Material](class_material.md) for the specified `surface` of the [Mesh](class_mesh.md) resource. See also [get_surface_override_material_count()](class_meshinstance3d.md).

**Note:** This returns the [Material](class_material.md) associated to the **MeshInstance3D**'s Surface Material Override properties, not the material within the [Mesh](class_mesh.md) resource. To get the material within the [Mesh](class_mesh.md) resource, use [Mesh.surface_get_material()](class_mesh.md) instead.

----

[int](class_int.md) **get_surface_override_material_count**() |const| [🔗](class_meshinstance3d.md)

Returns the number of surface override materials. This is equivalent to [Mesh.get_surface_count()](class_mesh.md). See also [get_surface_override_material()](class_meshinstance3d.md).

----

|void| **set_blend_shape_value**(blend_shape_idx\: [int](class_int.md), value\: [float](class_float.md)) [🔗](class_meshinstance3d.md)

Sets the value of the blend shape at `blend_shape_idx` to `value`. Produces an error if [mesh](class_meshinstance3d.md) is `null` or doesn't have a blend shape at that index.

----

|void| **set_surface_override_material**(surface\: [int](class_int.md), material\: [Material](class_material.md)) [🔗](class_meshinstance3d.md)

Sets the override `material` for the specified `surface` of the [Mesh](class_mesh.md) resource. This material is associated with this **MeshInstance3D** rather than with [mesh](class_meshinstance3d.md).

**Note:** This assigns the [Material](class_material.md) associated to the **MeshInstance3D**'s Surface Material Override properties, not the material within the [Mesh](class_mesh.md) resource. To set the material within the [Mesh](class_mesh.md) resource, use [Mesh.surface_set_material()](class_mesh.md) instead.
