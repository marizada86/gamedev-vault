---
title: "GridMap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gridmap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gridmap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gridmap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 06694a8974e29f7bc7488b276ccb2ad5d9067464a4ecec7b64eb7a70d399c861
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GridMap

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node for 3D tile-based maps.

## Description

GridMap lets you place meshes on a grid interactively. It works both from the editor and from scripts, which can help you create in-game level editors.

GridMaps use a [MeshLibrary](class_meshlibrary.md) which contains a list of tiles. Each tile is a mesh with materials plus optional collision and navigation shapes.

A GridMap contains a collection of cells. Each grid cell refers to a tile in the [MeshLibrary](class_meshlibrary.md). All cells in the map have the same dimensions.

Internally, a GridMap is split into a sparse collection of octants for efficient rendering and physics processing. Every octant has the same dimensions and can contain several cells.

**Note:** GridMap doesn't extend [VisualInstance3D](class_visualinstance3d.md) and therefore can't be hidden or cull masked based on [VisualInstance3D.layers](class_visualinstance3d.md). If you make a light not affect the first layer, the whole GridMap won't be lit by the light in question.

## Tutorials

- [Using gridmaps](../tutorials/3d/using_gridmaps.md)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [3D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-3d-demo/)

## Properties

| [bool](class_bool.md) | [bake_navigation](class_gridmap.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [cell_center_x](class_gridmap.md) | `true` |
| [bool](class_bool.md) | [cell_center_y](class_gridmap.md) | `true` |
| [bool](class_bool.md) | [cell_center_z](class_gridmap.md) | `true` |
| [int](class_int.md) | [cell_octant_size](class_gridmap.md) | `8` |
| [float](class_float.md) | [cell_scale](class_gridmap.md) | `1.0` |
| [Vector3](class_vector3.md) | [cell_size](class_gridmap.md) | `Vector3(2, 2, 2)` |
| [int](class_int.md) | [collision_layer](class_gridmap.md) | `1` |
| [int](class_int.md) | [collision_mask](class_gridmap.md) | `1` |
| [float](class_float.md) | [collision_priority](class_gridmap.md) | `1.0` |
| [DebugVisibilityMode](class_gridmap.md) | [collision_visibility_mode](class_gridmap.md) | `0` |
| [Color](class_color.md) | [debug_octant_color](class_gridmap.md) | `Color(1, 1, 1, 1)` |
| [bool](class_bool.md) | [debug_show_octants](class_gridmap.md) | `false` |
| [MeshLibrary](class_meshlibrary.md) | [mesh_library](class_gridmap.md) |  |
| [PhysicsMaterial](class_physicsmaterial.md) | [physics_material](class_gridmap.md) |  |

## Methods

| \|void\| | [clear](class_gridmap.md)() |
| --- | --- |
| \|void\| | [clear_baked_meshes](class_gridmap.md)() |
| [RID](class_rid.md) | [get_bake_mesh_instance](class_gridmap.md)(idx\: [int](class_int.md)) |
| [Array](class_array.md) | [get_bake_meshes](class_gridmap.md)() |
| [Basis](class_basis.md) | [get_basis_with_orthogonal_index](class_gridmap.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_cell_item](class_gridmap.md)(position\: [Vector3i](class_vector3i.md)) \|const\| |
| [Basis](class_basis.md) | [get_cell_item_basis](class_gridmap.md)(position\: [Vector3i](class_vector3i.md)) \|const\| |
| [int](class_int.md) | [get_cell_item_orientation](class_gridmap.md)(position\: [Vector3i](class_vector3i.md)) \|const\| |
| [bool](class_bool.md) | [get_collision_layer_value](class_gridmap.md)(layer_number\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_collision_mask_value](class_gridmap.md)(layer_number\: [int](class_int.md)) \|const\| |
| [Array](class_array.md) | [get_meshes](class_gridmap.md)() \|const\| |
| [RID](class_rid.md) | [get_navigation_map](class_gridmap.md)() \|const\| |
| [Vector3i](class_vector3i.md) | [get_octant_coords_from_cell_coords](class_gridmap.md)(cell_coords\: [Vector3i](class_vector3i.md)) \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_octants_in_bounds](class_gridmap.md)(bounds\: [AABB](class_aabb.md)) \|const\| |
| [int](class_int.md) | [get_orthogonal_index_from_basis](class_gridmap.md)(basis\: [Basis](class_basis.md)) \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_used_cells](class_gridmap.md)() \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_used_cells_by_item](class_gridmap.md)(item\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_used_cells_in_octant](class_gridmap.md)(octant_coords\: [Vector3i](class_vector3i.md)) \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_used_cells_in_octant_by_item](class_gridmap.md)(octant_coords\: [Vector3i](class_vector3i.md), item\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_used_octants](class_gridmap.md)() \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_used_octants_by_item](class_gridmap.md)(item\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [get_used_octants_in_bounds](class_gridmap.md)(bounds\: [AABB](class_aabb.md)) \|const\| |
| [Vector3i](class_vector3i.md) | [local_to_map](class_gridmap.md)(local_position\: [Vector3](class_vector3.md)) \|const\| |
| \|void\| | [make_baked_meshes](class_gridmap.md)(gen_lightmap_uv\: [bool](class_bool.md) = false, lightmap_uv_texel_size\: [float](class_float.md) = 0.1) |
| [Vector3](class_vector3.md) | [map_to_local](class_gridmap.md)(map_position\: [Vector3i](class_vector3i.md)) \|const\| |
| \|void\| | [resource_changed](class_gridmap.md)(resource\: [Resource](class_resource.md)) |
| \|void\| | [set_cell_item](class_gridmap.md)(position\: [Vector3i](class_vector3i.md), item\: [int](class_int.md), orientation\: [int](class_int.md) = 0) |
| \|void\| | [set_collision_layer_value](class_gridmap.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_collision_mask_value](class_gridmap.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_map](class_gridmap.md)(navigation_map\: [RID](class_rid.md)) |

----

## Signals

**cell_size_changed**(cell_size\: [Vector3](class_vector3.md)) [🔗](class_gridmap.md)

Emitted when [cell_size](class_gridmap.md) changes.

----

**changed**() [🔗](class_gridmap.md)

Emitted when the [MeshLibrary](class_meshlibrary.md) of this GridMap changes.

----

## Enumerations

enum **DebugVisibilityMode**: [🔗](class_gridmap.md)

[DebugVisibilityMode](class_gridmap.md) **DEBUG_VISIBILITY_MODE_DEFAULT** = `0`

Hide the collisions debug shapes in the editor, and use the debug settings to determine their visibility in game (i.e. [SceneTree.debug_collisions_hint](class_scenetree.md) or [SceneTree.debug_navigation_hint](class_scenetree.md)).

[DebugVisibilityMode](class_gridmap.md) **DEBUG_VISIBILITY_MODE_FORCE_SHOW** = `1`

Always show the collisions debug shapes.

[DebugVisibilityMode](class_gridmap.md) **DEBUG_VISIBILITY_MODE_FORCE_HIDE** = `2`

Always hide the collisions debug shapes.

----

## Constants

**INVALID_CELL_ITEM** = `-1` [🔗](class_gridmap.md)

Invalid cell item that can be used in [set_cell_item()](class_gridmap.md) to clear cells (or represent an empty cell in [get_cell_item()](class_gridmap.md)).

----

## Property Descriptions

[bool](class_bool.md) **bake_navigation** = `false` [🔗](class_gridmap.md)

- |void| **set_bake_navigation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_baking_navigation**()

If `true`, this GridMap creates a navigation region for each cell that uses a [mesh_library](class_gridmap.md) item with a navigation mesh. The created navigation region will use the navigation layers bitmask assigned to the [MeshLibrary](class_meshlibrary.md)'s item.

----

[bool](class_bool.md) **cell_center_x** = `true` [🔗](class_gridmap.md)

- |void| **set_center_x**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_center_x**()

If `true`, grid items are centered on the X axis.

----

[bool](class_bool.md) **cell_center_y** = `true` [🔗](class_gridmap.md)

- |void| **set_center_y**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_center_y**()

If `true`, grid items are centered on the Y axis.

----

[bool](class_bool.md) **cell_center_z** = `true` [🔗](class_gridmap.md)

- |void| **set_center_z**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_center_z**()

If `true`, grid items are centered on the Z axis.

----

[int](class_int.md) **cell_octant_size** = `8` [🔗](class_gridmap.md)

- |void| **set_octant_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_octant_size**()

The size of each octant measured in number of cells. This applies to all three axis.

----

[float](class_float.md) **cell_scale** = `1.0` [🔗](class_gridmap.md)

- |void| **set_cell_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_cell_scale**()

The scale of the cell items.

This does not affect the size of the grid cells themselves, only the items in them. This can be used to make cell items overlap their neighbors.

----

[Vector3](class_vector3.md) **cell_size** = `Vector3(2, 2, 2)` [🔗](class_gridmap.md)

- |void| **set_cell_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_cell_size**()

The dimensions of the grid's cells.

This does not affect the size of the meshes. See [cell_scale](class_gridmap.md).

----

[int](class_int.md) **collision_layer** = `1` [🔗](class_gridmap.md)

- |void| **set_collision_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_layer**()

The physics layers this GridMap is in.

GridMaps act as static bodies, meaning they aren't affected by gravity or other forces. They only affect other physics bodies that collide with them.

----

[int](class_int.md) **collision_mask** = `1` [🔗](class_gridmap.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers this GridMap detects collisions in. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[float](class_float.md) **collision_priority** = `1.0` [🔗](class_gridmap.md)

- |void| **set_collision_priority**(value\: [float](class_float.md))
- [float](class_float.md) **get_collision_priority**()

The priority used to solve colliding when occurring penetration. The higher the priority is, the lower the penetration into the object will be. This can for example be used to prevent the player from breaking through the boundaries of a level.

----

[DebugVisibilityMode](class_gridmap.md) **collision_visibility_mode** = `0` [🔗](class_gridmap.md)

- |void| **set_collision_visibility_mode**(value\: [DebugVisibilityMode](class_gridmap.md))
- [DebugVisibilityMode](class_gridmap.md) **get_collision_visibility_mode**()

Show or hide the **GridMap**'s collision shapes. If set to [DEBUG_VISIBILITY_MODE_DEFAULT](class_gridmap.md), this depends on the show collision debug settings.

----

[Color](class_color.md) **debug_octant_color** = `Color(1, 1, 1, 1)` [🔗](class_gridmap.md)

- |void| **set_debug_octant_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_octant_color**()

The [Color](class_color.md) used for rendering octant debug visuals when [debug_show_octants](class_gridmap.md) is enabled.

----

[bool](class_bool.md) **debug_show_octants** = `false` [🔗](class_gridmap.md)

- |void| **set_debug_show_octants**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_debug_show_octants**()

If `true`, shows debug visuals for octants.

----

[MeshLibrary](class_meshlibrary.md) **mesh_library** [🔗](class_gridmap.md)

- |void| **set_mesh_library**(value\: [MeshLibrary](class_meshlibrary.md))
- [MeshLibrary](class_meshlibrary.md) **get_mesh_library**()

The assigned [MeshLibrary](class_meshlibrary.md).

----

[PhysicsMaterial](class_physicsmaterial.md) **physics_material** [🔗](class_gridmap.md)

- |void| **set_physics_material**(value\: [PhysicsMaterial](class_physicsmaterial.md))
- [PhysicsMaterial](class_physicsmaterial.md) **get_physics_material**()

Overrides the default friction and bounce physics properties for the whole **GridMap**.

----

## Method Descriptions

|void| **clear**() [🔗](class_gridmap.md)

Clear all cells.

----

|void| **clear_baked_meshes**() [🔗](class_gridmap.md)

Clears all baked meshes. See [make_baked_meshes()](class_gridmap.md).

----

[RID](class_rid.md) **get_bake_mesh_instance**(idx\: [int](class_int.md)) [🔗](class_gridmap.md)

Returns [RID](class_rid.md) of a baked mesh with the given `idx`.

----

[Array](class_array.md) **get_bake_meshes**() [🔗](class_gridmap.md)

Returns an array of [ArrayMesh](class_arraymesh.md)es and [Transform3D](class_transform3d.md) references of all bake meshes that exist within the current GridMap. Even indices contain [ArrayMesh](class_arraymesh.md)es, while odd indices contain [Transform3D](class_transform3d.md)s that are always equal to [Transform3D.IDENTITY](class_transform3d.md).

This method relies on the output of [make_baked_meshes()](class_gridmap.md), which will be called with `gen_lightmap_uv` set to `true` and `lightmap_uv_texel_size` set to `0.1` if it hasn't been called yet.

----

[Basis](class_basis.md) **get_basis_with_orthogonal_index**(index\: [int](class_int.md)) |const| [🔗](class_gridmap.md)

Returns one of 24 possible rotations that lie along the vectors (x,y,z) with each component being either -1, 0, or 1. For further details, refer to the Godot source code.

----

[int](class_int.md) **get_cell_item**(position\: [Vector3i](class_vector3i.md)) |const| [🔗](class_gridmap.md)

The [MeshLibrary](class_meshlibrary.md) item index located at the given grid coordinates. If the cell is empty, [INVALID_CELL_ITEM](class_gridmap.md) will be returned.

----

[Basis](class_basis.md) **get_cell_item_basis**(position\: [Vector3i](class_vector3i.md)) |const| [🔗](class_gridmap.md)

Returns the basis that gives the specified cell its orientation.

----

[int](class_int.md) **get_cell_item_orientation**(position\: [Vector3i](class_vector3i.md)) |const| [🔗](class_gridmap.md)

The orientation of the cell at the given grid coordinates. `-1` is returned if the cell is empty.

----

[bool](class_bool.md) **get_collision_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_gridmap.md)

Returns whether or not the specified layer of the [collision_layer](class_gridmap.md) is enabled, given a `layer_number` between 1 and 32.

----

[bool](class_bool.md) **get_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_gridmap.md)

Returns whether or not the specified layer of the [collision_mask](class_gridmap.md) is enabled, given a `layer_number` between 1 and 32.

----

[Array](class_array.md) **get_meshes**() |const| [🔗](class_gridmap.md)

Returns an array of [Transform3D](class_transform3d.md) and [Mesh](class_mesh.md) references corresponding to the non-empty cells in the grid. The transforms are specified in local space. Even indices contain [Transform3D](class_transform3d.md)s, while odd indices contain [Mesh](class_mesh.md)es related to the [Transform3D](class_transform3d.md) in the index preceding it.

----

[RID](class_rid.md) **get_navigation_map**() |const| [🔗](class_gridmap.md)

Returns the [RID](class_rid.md) of the navigation map this GridMap node uses for its cell baked navigation meshes.

This function returns always the map set on the GridMap node and not the map on the NavigationServer. If the map is changed directly with the NavigationServer API the GridMap node will not be aware of the map change.

----

[Vector3i](class_vector3i.md) **get_octant_coords_from_cell_coords**(cell_coords\: [Vector3i](class_vector3i.md)) |const| [🔗](class_gridmap.md)

Returns the [Vector3i](class_vector3i.md) octant coordinates of the octant that the cell at `cell_coords` belongs to.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_octants_in_bounds**(bounds\: [AABB](class_aabb.md)) |const| [🔗](class_gridmap.md)

Returns an array of [Vector3i](class_vector3i.md) octant coordinates that are inside the given `bounds`, including octants that have no cells in use.

----

[int](class_int.md) **get_orthogonal_index_from_basis**(basis\: [Basis](class_basis.md)) |const| [🔗](class_gridmap.md)

This function considers a discretization of rotations into 24 points on unit sphere, lying along the vectors (x,y,z) with each component being either -1, 0, or 1, and returns the index (in the range from 0 to 23) of the point best representing the orientation of the object. For further details, refer to the Godot source code.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_used_cells**() |const| [🔗](class_gridmap.md)

Returns an array of [Vector3](class_vector3.md) with the non-empty cell coordinates in the grid map.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_used_cells_by_item**(item\: [int](class_int.md)) |const| [🔗](class_gridmap.md)

Returns an array of all cells with the given item index specified in `item`.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_used_cells_in_octant**(octant_coords\: [Vector3i](class_vector3i.md)) |const| [🔗](class_gridmap.md)

Returns an array of [Vector3i](class_vector3i.md)s with the cell coordinates of non-empty cells inside the octant at `octant_coords`.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_used_cells_in_octant_by_item**(octant_coords\: [Vector3i](class_vector3i.md), item\: [int](class_int.md)) |const| [🔗](class_gridmap.md)

Returns an array of [Vector3i](class_vector3i.md)s with the cell coordinates of cells inside the octant at `octant_coords` that use the specified cell `item`.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_used_octants**() |const| [🔗](class_gridmap.md)

Returns an array of [Vector3i](class_vector3i.md)s with the octant coordinates of the non-empty octants in the grid map.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_used_octants_by_item**(item\: [int](class_int.md)) |const| [🔗](class_gridmap.md)

Returns an array of [Vector3i](class_vector3i.md)s with the octant coordinates of the octants that use the specified `item` in the grid map.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **get_used_octants_in_bounds**(bounds\: [AABB](class_aabb.md)) |const| [🔗](class_gridmap.md)

Returns an array of [Vector3i](class_vector3i.md)s with the octant coordinates of non-empty octants that are inside the local `bounds`.

----

[Vector3i](class_vector3i.md) **local_to_map**(local_position\: [Vector3](class_vector3.md)) |const| [🔗](class_gridmap.md)

Returns the map coordinates of the cell containing the given `local_position`. If `local_position` is in global coordinates, consider using [Node3D.to_local()](class_node3d.md) before passing it to this method. See also [map_to_local()](class_gridmap.md).

----

|void| **make_baked_meshes**(gen_lightmap_uv\: [bool](class_bool.md) = false, lightmap_uv_texel_size\: [float](class_float.md) = 0.1) [🔗](class_gridmap.md)

Generates a baked mesh that represents all meshes in the assigned [MeshLibrary](class_meshlibrary.md) for use with [LightmapGI](class_lightmapgi.md). If `gen_lightmap_uv` is `true`, UV2 data will be generated for each mesh currently used in the **GridMap**. Otherwise, only meshes that already have UV2 data present will be able to use baked lightmaps. When generating UV2, `lightmap_uv_texel_size` controls the texel density for lightmaps, with lower values resulting in more detailed lightmaps. `lightmap_uv_texel_size` is ignored if `gen_lightmap_uv` is `false`. See also [get_bake_meshes()](class_gridmap.md), which relies on the output of this method.

**Note:** Calling this method will not actually bake lightmaps, as lightmap baking is performed using the [LightmapGI](class_lightmapgi.md) node.

----

[Vector3](class_vector3.md) **map_to_local**(map_position\: [Vector3i](class_vector3i.md)) |const| [🔗](class_gridmap.md)

Returns the position of a grid cell in the GridMap's local coordinate space. The returned position is centered according to the values of [cell_center_x](class_gridmap.md), [cell_center_y](class_gridmap.md), and [cell_center_z](class_gridmap.md). To convert the returned value into global coordinates, use [Node3D.to_global()](class_node3d.md). See also [local_to_map()](class_gridmap.md).

----

|void| **resource_changed**(resource\: [Resource](class_resource.md)) [🔗](class_gridmap.md)

**Deprecated:** Use [Resource.changed](class_resource.md) instead.

This method does nothing.

----

|void| **set_cell_item**(position\: [Vector3i](class_vector3i.md), item\: [int](class_int.md), orientation\: [int](class_int.md) = 0) [🔗](class_gridmap.md)

Sets the mesh index for the cell referenced by its grid coordinates.

A negative item index such as [INVALID_CELL_ITEM](class_gridmap.md) will clear the cell.

Optionally, the item's orientation can be passed. For valid orientation values, see [get_orthogonal_index_from_basis()](class_gridmap.md).

----

|void| **set_collision_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_gridmap.md)

Based on `value`, enables or disables the specified layer in the [collision_layer](class_gridmap.md), given a `layer_number` between 1 and 32.

----

|void| **set_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_gridmap.md)

Based on `value`, enables or disables the specified layer in the [collision_mask](class_gridmap.md), given a `layer_number` between 1 and 32.

----

|void| **set_navigation_map**(navigation_map\: [RID](class_rid.md)) [🔗](class_gridmap.md)

Sets the [RID](class_rid.md) of the navigation map this GridMap node should use for its cell baked navigation meshes.
