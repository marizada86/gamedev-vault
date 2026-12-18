---
title: "TileSet"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tileset.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tileset.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tileset.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1f3ae8631803d999e9e16d22d4b02ad6223f63fc82f0148c7159e61c5567cdd5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TileSet

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Tile library for tilemaps.

## Description

A TileSet is a library of tiles for a [TileMapLayer](class_tilemaplayer.md). A TileSet handles a list of [TileSetSource](class_tilesetsource.md), each of them storing a set of tiles.

Tiles can either be from a [TileSetAtlasSource](class_tilesetatlassource.md), which renders tiles out of a texture with support for physics, navigation, etc., or from a [TileSetScenesCollectionSource](class_tilesetscenescollectionsource.md), which exposes scene-based tiles.

Tiles are referenced by using three IDs: their source ID, their atlas coordinates ID, and their alternative tile ID.

A TileSet can be configured so that its tiles expose more or fewer properties. To do so, the TileSet resources use property layers, which you can add or remove depending on your needs.

For example, adding a physics layer allows giving collision shapes to your tiles. Each layer has dedicated properties (physics layer and mask), so you may add several TileSet physics layers for each type of collision you need.

See the functions to add new layers for more information.

## Tutorials

- [Using Tilemaps](../tutorials/2d/using_tilemaps.md)

- [2D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-2d-demo/)

- [2D Isometric Demo](https://store.godotengine.org/asset/godot-foundation/isometric-game-demo/)

- [2D Hexagonal Demo](https://store.godotengine.org/asset/godot-foundation/hexagonal-game-demo/)

- [2D Grid-based Navigation with AStarGrid2D Demo](https://store.godotengine.org/asset/godot-foundation/grid-based-navigation-with-astargrid2d-demo/)

- [2D Role Playing Game (RPG) Demo](https://store.godotengine.org/asset/godot-foundation/role-playing-game-demo/)

- [2D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-2d-demo/)

## Properties

| [TileLayout](class_tileset.md) | [tile_layout](class_tileset.md) | `0` |
| --- | --- | --- |
| [TileOffsetAxis](class_tileset.md) | [tile_offset_axis](class_tileset.md) | `0` |
| [TileShape](class_tileset.md) | [tile_shape](class_tileset.md) | `0` |
| [Vector2i](class_vector2i.md) | [tile_size](class_tileset.md) | `Vector2i(16, 16)` |
| [bool](class_bool.md) | [uv_clipping](class_tileset.md) | `false` |

## Methods

| \|void\| | [add_custom_data_layer](class_tileset.md)(to_position\: [int](class_int.md) = -1) |
| --- | --- |
| \|void\| | [add_navigation_layer](class_tileset.md)(to_position\: [int](class_int.md) = -1) |
| \|void\| | [add_occlusion_layer](class_tileset.md)(to_position\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_pattern](class_tileset.md)(pattern\: [TileMapPattern](class_tilemappattern.md), index\: [int](class_int.md) = -1) |
| \|void\| | [add_physics_layer](class_tileset.md)(to_position\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_source](class_tileset.md)(source\: [TileSetSource](class_tilesetsource.md), atlas_source_id_override\: [int](class_int.md) = -1) |
| \|void\| | [add_terrain](class_tileset.md)(terrain_set\: [int](class_int.md), to_position\: [int](class_int.md) = -1) |
| \|void\| | [add_terrain_set](class_tileset.md)(to_position\: [int](class_int.md) = -1) |
| \|void\| | [cleanup_invalid_tile_proxies](class_tileset.md)() |
| \|void\| | [clear_terrains](class_tileset.md)(terrain_set\: [int](class_int.md)) |
| \|void\| | [clear_tile_proxies](class_tileset.md)() |
| [Array](class_array.md) | [get_alternative_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) |
| [Array](class_array.md) | [get_coords_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md)) |
| [int](class_int.md) | [get_custom_data_layer_by_name](class_tileset.md)(layer_name\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [get_custom_data_layer_name](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [Variant.Type](class_@globalscope.md) | [get_custom_data_layer_type](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_custom_data_layers_count](class_tileset.md)() \|const\| |
| [bool](class_bool.md) | [get_navigation_layer_layer_value](class_tileset.md)(layer_index\: [int](class_int.md), layer_number\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_navigation_layer_layers](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_navigation_layers_count](class_tileset.md)() \|const\| |
| [int](class_int.md) | [get_next_source_id](class_tileset.md)() \|const\| |
| [int](class_int.md) | [get_occlusion_layer_light_mask](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_occlusion_layer_sdf_collision](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_occlusion_layers_count](class_tileset.md)() \|const\| |
| [TileMapPattern](class_tilemappattern.md) | [get_pattern](class_tileset.md)(index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [get_patterns_count](class_tileset.md)() |
| [int](class_int.md) | [get_physics_layer_collision_layer](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_physics_layer_collision_mask](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_physics_layer_collision_priority](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [PhysicsMaterial](class_physicsmaterial.md) | [get_physics_layer_physics_material](class_tileset.md)(layer_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_physics_layers_count](class_tileset.md)() \|const\| |
| [TileSetSource](class_tilesetsource.md) | [get_source](class_tileset.md)(source_id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_source_count](class_tileset.md)() \|const\| |
| [int](class_int.md) | [get_source_id](class_tileset.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_source_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md)) |
| [Color](class_color.md) | [get_terrain_color](class_tileset.md)(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_terrain_name](class_tileset.md)(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md)) \|const\| |
| [TerrainMode](class_tileset.md) | [get_terrain_set_mode](class_tileset.md)(terrain_set\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_terrain_sets_count](class_tileset.md)() \|const\| |
| [int](class_int.md) | [get_terrains_count](class_tileset.md)(terrain_set\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_alternative_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) |
| [bool](class_bool.md) | [has_coords_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md)) |
| [bool](class_bool.md) | [has_custom_data_layer_by_name](class_tileset.md)(layer_name\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_source](class_tileset.md)(source_id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_source_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md)) |
| [Array](class_array.md) | [map_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) \|const\| |
| \|void\| | [move_custom_data_layer](class_tileset.md)(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [move_navigation_layer](class_tileset.md)(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [move_occlusion_layer](class_tileset.md)(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [move_physics_layer](class_tileset.md)(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [move_terrain](class_tileset.md)(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [move_terrain_set](class_tileset.md)(terrain_set\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [remove_alternative_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) |
| \|void\| | [remove_coords_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md)) |
| \|void\| | [remove_custom_data_layer](class_tileset.md)(layer_index\: [int](class_int.md)) |
| \|void\| | [remove_navigation_layer](class_tileset.md)(layer_index\: [int](class_int.md)) |
| \|void\| | [remove_occlusion_layer](class_tileset.md)(layer_index\: [int](class_int.md)) |
| \|void\| | [remove_pattern](class_tileset.md)(index\: [int](class_int.md)) |
| \|void\| | [remove_physics_layer](class_tileset.md)(layer_index\: [int](class_int.md)) |
| \|void\| | [remove_source](class_tileset.md)(source_id\: [int](class_int.md)) |
| \|void\| | [remove_source_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md)) |
| \|void\| | [remove_terrain](class_tileset.md)(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md)) |
| \|void\| | [remove_terrain_set](class_tileset.md)(terrain_set\: [int](class_int.md)) |
| \|void\| | [set_alternative_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md), source_to\: [int](class_int.md), coords_to\: [Vector2i](class_vector2i.md), alternative_to\: [int](class_int.md)) |
| \|void\| | [set_coords_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), source_to\: [int](class_int.md), coords_to\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_custom_data_layer_name](class_tileset.md)(layer_index\: [int](class_int.md), layer_name\: [String](class_string.md)) |
| \|void\| | [set_custom_data_layer_type](class_tileset.md)(layer_index\: [int](class_int.md), layer_type\: [Variant.Type](class_@globalscope.md)) |
| \|void\| | [set_navigation_layer_layer_value](class_tileset.md)(layer_index\: [int](class_int.md), layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_layer_layers](class_tileset.md)(layer_index\: [int](class_int.md), layers\: [int](class_int.md)) |
| \|void\| | [set_occlusion_layer_light_mask](class_tileset.md)(layer_index\: [int](class_int.md), light_mask\: [int](class_int.md)) |
| \|void\| | [set_occlusion_layer_sdf_collision](class_tileset.md)(layer_index\: [int](class_int.md), sdf_collision\: [bool](class_bool.md)) |
| \|void\| | [set_physics_layer_collision_layer](class_tileset.md)(layer_index\: [int](class_int.md), layer\: [int](class_int.md)) |
| \|void\| | [set_physics_layer_collision_mask](class_tileset.md)(layer_index\: [int](class_int.md), mask\: [int](class_int.md)) |
| \|void\| | [set_physics_layer_collision_priority](class_tileset.md)(layer_index\: [int](class_int.md), priority\: [float](class_float.md)) |
| \|void\| | [set_physics_layer_physics_material](class_tileset.md)(layer_index\: [int](class_int.md), physics_material\: [PhysicsMaterial](class_physicsmaterial.md)) |
| \|void\| | [set_source_id](class_tileset.md)(source_id\: [int](class_int.md), new_source_id\: [int](class_int.md)) |
| \|void\| | [set_source_level_tile_proxy](class_tileset.md)(source_from\: [int](class_int.md), source_to\: [int](class_int.md)) |
| \|void\| | [set_terrain_color](class_tileset.md)(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_terrain_name](class_tileset.md)(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_terrain_set_mode](class_tileset.md)(terrain_set\: [int](class_int.md), mode\: [TerrainMode](class_tileset.md)) |

----

## Enumerations

enum **TileShape**: [🔗](class_tileset.md)

[TileShape](class_tileset.md) **TILE_SHAPE_SQUARE** = `0`

Rectangular tile shape.

[TileShape](class_tileset.md) **TILE_SHAPE_ISOMETRIC** = `1`

Diamond tile shape (for isometric look).

**Note:** Isometric **TileSet** works best if all sibling [TileMapLayer](class_tilemaplayer.md)s and their parent inheriting from [Node2D](class_node2d.md) have Y-sort enabled.

[TileShape](class_tileset.md) **TILE_SHAPE_HALF_OFFSET_SQUARE** = `2`

Rectangular tile shape with one row/column out of two offset by half a tile.

[TileShape](class_tileset.md) **TILE_SHAPE_HEXAGON** = `3`

Hexagonal tile shape.

----

enum **TileLayout**: [🔗](class_tileset.md)

[TileLayout](class_tileset.md) **TILE_LAYOUT_STACKED** = `0`

Tile coordinates layout where both axis stay consistent with their respective local horizontal and vertical axis.

[TileLayout](class_tileset.md) **TILE_LAYOUT_STACKED_OFFSET** = `1`

Same as [TILE_LAYOUT_STACKED](class_tileset.md), but the first half-offset is negative instead of positive.

[TileLayout](class_tileset.md) **TILE_LAYOUT_STAIRS_RIGHT** = `2`

Tile coordinates layout where the horizontal axis stay horizontal, and the vertical one goes down-right.

[TileLayout](class_tileset.md) **TILE_LAYOUT_STAIRS_DOWN** = `3`

Tile coordinates layout where the vertical axis stay vertical, and the horizontal one goes down-right.

[TileLayout](class_tileset.md) **TILE_LAYOUT_DIAMOND_RIGHT** = `4`

Tile coordinates layout where the horizontal axis goes up-right, and the vertical one goes down-right.

[TileLayout](class_tileset.md) **TILE_LAYOUT_DIAMOND_DOWN** = `5`

Tile coordinates layout where the horizontal axis goes down-right, and the vertical one goes down-left.

----

enum **TileOffsetAxis**: [🔗](class_tileset.md)

[TileOffsetAxis](class_tileset.md) **TILE_OFFSET_AXIS_HORIZONTAL** = `0`

Horizontal half-offset.

[TileOffsetAxis](class_tileset.md) **TILE_OFFSET_AXIS_VERTICAL** = `1`

Vertical half-offset.

----

enum **CellNeighbor**: [🔗](class_tileset.md)

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_RIGHT_SIDE** = `0`

Neighbor on the right side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_RIGHT_CORNER** = `1`

Neighbor in the right corner.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_BOTTOM_RIGHT_SIDE** = `2`

Neighbor on the bottom right side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_BOTTOM_RIGHT_CORNER** = `3`

Neighbor in the bottom right corner.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_BOTTOM_SIDE** = `4`

Neighbor on the bottom side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_BOTTOM_CORNER** = `5`

Neighbor in the bottom corner.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_BOTTOM_LEFT_SIDE** = `6`

Neighbor on the bottom left side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_BOTTOM_LEFT_CORNER** = `7`

Neighbor in the bottom left corner.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_LEFT_SIDE** = `8`

Neighbor on the left side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_LEFT_CORNER** = `9`

Neighbor in the left corner.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_TOP_LEFT_SIDE** = `10`

Neighbor on the top left side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_TOP_LEFT_CORNER** = `11`

Neighbor in the top left corner.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_TOP_SIDE** = `12`

Neighbor on the top side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_TOP_CORNER** = `13`

Neighbor in the top corner.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_TOP_RIGHT_SIDE** = `14`

Neighbor on the top right side.

[CellNeighbor](class_tileset.md) **CELL_NEIGHBOR_TOP_RIGHT_CORNER** = `15`

Neighbor in the top right corner.

----

enum **TerrainMode**: [🔗](class_tileset.md)

[TerrainMode](class_tileset.md) **TERRAIN_MODE_MATCH_CORNERS_AND_SIDES** = `0`

Requires both corners and side to match with neighboring tiles' terrains.

[TerrainMode](class_tileset.md) **TERRAIN_MODE_MATCH_CORNERS** = `1`

Requires corners to match with neighboring tiles' terrains.

[TerrainMode](class_tileset.md) **TERRAIN_MODE_MATCH_SIDES** = `2`

Requires sides to match with neighboring tiles' terrains.

----

## Property Descriptions

[TileLayout](class_tileset.md) **tile_layout** = `0` [🔗](class_tileset.md)

- |void| **set_tile_layout**(value\: [TileLayout](class_tileset.md))
- [TileLayout](class_tileset.md) **get_tile_layout**()

For all half-offset shapes (Isometric, Hexagonal and Half-Offset square), changes the way tiles are indexed in the [TileMapLayer](class_tilemaplayer.md) grid.

----

[TileOffsetAxis](class_tileset.md) **tile_offset_axis** = `0` [🔗](class_tileset.md)

- |void| **set_tile_offset_axis**(value\: [TileOffsetAxis](class_tileset.md))
- [TileOffsetAxis](class_tileset.md) **get_tile_offset_axis**()

For all half-offset shapes (Isometric, Hexagonal and Half-Offset square), determines the offset axis.

----

[TileShape](class_tileset.md) **tile_shape** = `0` [🔗](class_tileset.md)

- |void| **set_tile_shape**(value\: [TileShape](class_tileset.md))
- [TileShape](class_tileset.md) **get_tile_shape**()

The tile shape.

----

[Vector2i](class_vector2i.md) **tile_size** = `Vector2i(16, 16)` [🔗](class_tileset.md)

- |void| **set_tile_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_tile_size**()

The tile size, in pixels. For all tile shapes, this size corresponds to the encompassing rectangle of the tile shape. This is thus the minimal cell size required in an atlas.

----

[bool](class_bool.md) **uv_clipping** = `false` [🔗](class_tileset.md)

- |void| **set_uv_clipping**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_uv_clipping**()

Enables/Disable uv clipping when rendering the tiles.

----

## Method Descriptions

|void| **add_custom_data_layer**(to_position\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds a custom data layer to the TileSet at the given position `to_position` in the array. If `to_position` is -1, adds it at the end of the array.

Custom data layers allow assigning custom properties to atlas tiles.

----

|void| **add_navigation_layer**(to_position\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds a navigation layer to the TileSet at the given position `to_position` in the array. If `to_position` is -1, adds it at the end of the array.

Navigation layers allow assigning a navigable area to atlas tiles.

----

|void| **add_occlusion_layer**(to_position\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds an occlusion layer to the TileSet at the given position `to_position` in the array. If `to_position` is -1, adds it at the end of the array.

Occlusion layers allow assigning occlusion polygons to atlas tiles.

----

[int](class_int.md) **add_pattern**(pattern\: [TileMapPattern](class_tilemappattern.md), index\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds a [TileMapPattern](class_tilemappattern.md) to be stored in the TileSet resource. If provided, insert it at the given `index`.

----

|void| **add_physics_layer**(to_position\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds a physics layer to the TileSet at the given position `to_position` in the array. If `to_position` is -1, adds it at the end of the array.

Physics layers allow assigning collision polygons to atlas tiles.

----

[int](class_int.md) **add_source**(source\: [TileSetSource](class_tilesetsource.md), atlas_source_id_override\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds a [TileSetSource](class_tilesetsource.md) to the TileSet. If `atlas_source_id_override` is not -1, also set its source ID. Otherwise, a unique identifier is automatically generated.

The function returns the added source ID or -1 if the source could not be added.

**Warning:** A source cannot belong to two TileSets at the same time. If the added source was attached to another **TileSet**, it will be removed from that one.

----

|void| **add_terrain**(terrain_set\: [int](class_int.md), to_position\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds a new terrain to the given terrain set `terrain_set` at the given position `to_position` in the array. If `to_position` is -1, adds it at the end of the array.

----

|void| **add_terrain_set**(to_position\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Adds a new terrain set at the given position `to_position` in the array. If `to_position` is -1, adds it at the end of the array.

----

|void| **cleanup_invalid_tile_proxies**() [🔗](class_tileset.md)

Clears tile proxies pointing to invalid tiles.

----

|void| **clear_terrains**(terrain_set\: [int](class_int.md)) [🔗](class_tileset.md)

Clears all terrain properties for the given terrain set.

----

|void| **clear_tile_proxies**() [🔗](class_tileset.md)

Clears all tile proxies.

----

[Array](class_array.md) **get_alternative_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) [🔗](class_tileset.md)

Returns the alternative-level proxy for the given identifiers. The returned array contains the three proxies' target identifiers (source ID, atlas coordinate ID, and alternative tile ID).

If the TileSet has no proxy for the given identifiers, returns an empty Array.

----

[Array](class_array.md) **get_coords_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md)) [🔗](class_tileset.md)

Returns the coordinate-level proxy for the given identifiers. The returned array contains the two target identifiers of the proxy (source ID and atlas coordinates ID).

If the TileSet has no proxy for the given identifiers, returns an empty Array.

----

[int](class_int.md) **get_custom_data_layer_by_name**(layer_name\: [String](class_string.md)) |const| [🔗](class_tileset.md)

Returns the index of the custom data layer identified by the given name.

----

[String](class_string.md) **get_custom_data_layer_name**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the name of the custom data layer identified by the given index.

----

[Variant.Type](class_@globalscope.md) **get_custom_data_layer_type**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the type of the custom data layer identified by the given index.

----

[int](class_int.md) **get_custom_data_layers_count**() |const| [🔗](class_tileset.md)

Returns the custom data layers count.

----

[bool](class_bool.md) **get_navigation_layer_layer_value**(layer_index\: [int](class_int.md), layer_number\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns whether or not the specified navigation layer of the TileSet navigation data layer identified by the given `layer_index` is enabled, given a navigation_layers `layer_number` between 1 and 32.

----

[int](class_int.md) **get_navigation_layer_layers**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the navigation layers (as in the Navigation server) of the given TileSet navigation layer.

----

[int](class_int.md) **get_navigation_layers_count**() |const| [🔗](class_tileset.md)

Returns the navigation layers count.

----

[int](class_int.md) **get_next_source_id**() |const| [🔗](class_tileset.md)

Returns a new unused source ID. This generated ID is the same that a call to [add_source()](class_tileset.md) would return.

----

[int](class_int.md) **get_occlusion_layer_light_mask**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the light mask of the occlusion layer.

----

[bool](class_bool.md) **get_occlusion_layer_sdf_collision**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns if the occluders from this layer use `sdf_collision`.

----

[int](class_int.md) **get_occlusion_layers_count**() |const| [🔗](class_tileset.md)

Returns the occlusion layers count.

----

[TileMapPattern](class_tilemappattern.md) **get_pattern**(index\: [int](class_int.md) = -1) [🔗](class_tileset.md)

Returns the [TileMapPattern](class_tilemappattern.md) at the given `index`.

----

[int](class_int.md) **get_patterns_count**() [🔗](class_tileset.md)

Returns the number of [TileMapPattern](class_tilemappattern.md) this tile set handles.

----

[int](class_int.md) **get_physics_layer_collision_layer**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the collision layer (as in the physics server) bodies on the given TileSet's physics layer are in.

----

[int](class_int.md) **get_physics_layer_collision_mask**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the collision mask of bodies on the given TileSet's physics layer.

----

[float](class_float.md) **get_physics_layer_collision_priority**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the collision priority of bodies on the given TileSet's physics layer.

----

[PhysicsMaterial](class_physicsmaterial.md) **get_physics_layer_physics_material**(layer_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the physics material of bodies on the given TileSet's physics layer.

----

[int](class_int.md) **get_physics_layers_count**() |const| [🔗](class_tileset.md)

Returns the physics layers count.

----

[TileSetSource](class_tilesetsource.md) **get_source**(source_id\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the [TileSetSource](class_tilesetsource.md) with ID `source_id`.

----

[int](class_int.md) **get_source_count**() |const| [🔗](class_tileset.md)

Returns the number of [TileSetSource](class_tilesetsource.md) in this TileSet.

----

[int](class_int.md) **get_source_id**(index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the source ID for source with index `index`.

----

[int](class_int.md) **get_source_level_tile_proxy**(source_from\: [int](class_int.md)) [🔗](class_tileset.md)

Returns the source-level proxy for the given source identifier.

If the TileSet has no proxy for the given identifier, returns -1.

----

[Color](class_color.md) **get_terrain_color**(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns a terrain's color.

----

[String](class_string.md) **get_terrain_name**(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns a terrain's name.

----

[TerrainMode](class_tileset.md) **get_terrain_set_mode**(terrain_set\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns a terrain set mode.

----

[int](class_int.md) **get_terrain_sets_count**() |const| [🔗](class_tileset.md)

Returns the terrain sets count.

----

[int](class_int.md) **get_terrains_count**(terrain_set\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns the number of terrains in the given terrain set.

----

[bool](class_bool.md) **has_alternative_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) [🔗](class_tileset.md)

Returns if there is an alternative-level proxy for the given identifiers.

----

[bool](class_bool.md) **has_coords_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md)) [🔗](class_tileset.md)

Returns if there is a coodinates-level proxy for the given identifiers.

----

[bool](class_bool.md) **has_custom_data_layer_by_name**(layer_name\: [String](class_string.md)) |const| [🔗](class_tileset.md)

Returns if there is a custom data layer named `layer_name`.

----

[bool](class_bool.md) **has_source**(source_id\: [int](class_int.md)) |const| [🔗](class_tileset.md)

Returns if this TileSet has a source for the given source ID.

----

[bool](class_bool.md) **has_source_level_tile_proxy**(source_from\: [int](class_int.md)) [🔗](class_tileset.md)

Returns if there is a source-level proxy for the given source ID.

----

[Array](class_array.md) **map_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) |const| [🔗](class_tileset.md)

According to the configured proxies, maps the provided identifiers to a new set of identifiers. The source ID, atlas coordinates ID and alternative tile ID are returned as a 3 elements Array.

This function first look for matching alternative-level proxies, then coordinates-level proxies, then source-level proxies.

If no proxy corresponding to provided identifiers are found, returns the same values the ones used as arguments.

----

|void| **move_custom_data_layer**(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_tileset.md)

Moves the custom data layer at index `layer_index` to the given position `to_position` in the array. Also updates the atlas tiles accordingly.

----

|void| **move_navigation_layer**(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_tileset.md)

Moves the navigation layer at index `layer_index` to the given position `to_position` in the array. Also updates the atlas tiles accordingly.

----

|void| **move_occlusion_layer**(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_tileset.md)

Moves the occlusion layer at index `layer_index` to the given position `to_position` in the array. Also updates the atlas tiles accordingly.

----

|void| **move_physics_layer**(layer_index\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_tileset.md)

Moves the physics layer at index `layer_index` to the given position `to_position` in the array. Also updates the atlas tiles accordingly.

----

|void| **move_terrain**(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_tileset.md)

Moves the terrain at index `terrain_index` for terrain set `terrain_set` to the given position `to_position` in the array. Also updates the atlas tiles accordingly.

----

|void| **move_terrain_set**(terrain_set\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_tileset.md)

Moves the terrain set at index `terrain_set` to the given position `to_position` in the array. Also updates the atlas tiles accordingly.

----

|void| **remove_alternative_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md)) [🔗](class_tileset.md)

Removes an alternative-level proxy for the given identifiers.

----

|void| **remove_coords_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md)) [🔗](class_tileset.md)

Removes a coordinates-level proxy for the given identifiers.

----

|void| **remove_custom_data_layer**(layer_index\: [int](class_int.md)) [🔗](class_tileset.md)

Removes the custom data layer at index `layer_index`. Also updates the atlas tiles accordingly.

----

|void| **remove_navigation_layer**(layer_index\: [int](class_int.md)) [🔗](class_tileset.md)

Removes the navigation layer at index `layer_index`. Also updates the atlas tiles accordingly.

----

|void| **remove_occlusion_layer**(layer_index\: [int](class_int.md)) [🔗](class_tileset.md)

Removes the occlusion layer at index `layer_index`. Also updates the atlas tiles accordingly.

----

|void| **remove_pattern**(index\: [int](class_int.md)) [🔗](class_tileset.md)

Remove the [TileMapPattern](class_tilemappattern.md) at the given index.

----

|void| **remove_physics_layer**(layer_index\: [int](class_int.md)) [🔗](class_tileset.md)

Removes the physics layer at index `layer_index`. Also updates the atlas tiles accordingly.

----

|void| **remove_source**(source_id\: [int](class_int.md)) [🔗](class_tileset.md)

Removes the source with the given source ID.

----

|void| **remove_source_level_tile_proxy**(source_from\: [int](class_int.md)) [🔗](class_tileset.md)

Removes a source-level tile proxy.

----

|void| **remove_terrain**(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md)) [🔗](class_tileset.md)

Removes the terrain at index `terrain_index` in the given terrain set `terrain_set`. Also updates the atlas tiles accordingly.

----

|void| **remove_terrain_set**(terrain_set\: [int](class_int.md)) [🔗](class_tileset.md)

Removes the terrain set at index `terrain_set`. Also updates the atlas tiles accordingly.

----

|void| **set_alternative_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), alternative_from\: [int](class_int.md), source_to\: [int](class_int.md), coords_to\: [Vector2i](class_vector2i.md), alternative_to\: [int](class_int.md)) [🔗](class_tileset.md)

Create an alternative-level proxy for the given identifiers. A proxy will map set of tile identifiers to another set of identifiers.

Proxied tiles can be automatically replaced in TileMapLayer nodes using the editor.

----

|void| **set_coords_level_tile_proxy**(source_from\: [int](class_int.md), coords_from\: [Vector2i](class_vector2i.md), source_to\: [int](class_int.md), coords_to\: [Vector2i](class_vector2i.md)) [🔗](class_tileset.md)

Creates a coordinates-level proxy for the given identifiers. A proxy will map set of tile identifiers to another set of identifiers. The alternative tile ID is kept the same when using coordinates-level proxies.

Proxied tiles can be automatically replaced in TileMapLayer nodes using the editor.

----

|void| **set_custom_data_layer_name**(layer_index\: [int](class_int.md), layer_name\: [String](class_string.md)) [🔗](class_tileset.md)

Sets the name of the custom data layer identified by the given index. Names are identifiers of the layer therefore if the name is already taken it will fail and raise an error.

----

|void| **set_custom_data_layer_type**(layer_index\: [int](class_int.md), layer_type\: [Variant.Type](class_@globalscope.md)) [🔗](class_tileset.md)

Sets the type of the custom data layer identified by the given index.

----

|void| **set_navigation_layer_layer_value**(layer_index\: [int](class_int.md), layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_tileset.md)

Based on `value`, enables or disables the specified navigation layer of the TileSet navigation data layer identified by the given `layer_index`, given a navigation_layers `layer_number` between 1 and 32.

----

|void| **set_navigation_layer_layers**(layer_index\: [int](class_int.md), layers\: [int](class_int.md)) [🔗](class_tileset.md)

Sets the navigation layers (as in the navigation server) for navigation regions in the given TileSet navigation layer.

----

|void| **set_occlusion_layer_light_mask**(layer_index\: [int](class_int.md), light_mask\: [int](class_int.md)) [🔗](class_tileset.md)

Sets the occlusion layer (as in the rendering server) for occluders in the given TileSet occlusion layer.

----

|void| **set_occlusion_layer_sdf_collision**(layer_index\: [int](class_int.md), sdf_collision\: [bool](class_bool.md)) [🔗](class_tileset.md)

Enables or disables SDF collision for occluders in the given TileSet occlusion layer.

----

|void| **set_physics_layer_collision_layer**(layer_index\: [int](class_int.md), layer\: [int](class_int.md)) [🔗](class_tileset.md)

Sets the collision layer (as in the physics server) for bodies in the given TileSet physics layer.

----

|void| **set_physics_layer_collision_mask**(layer_index\: [int](class_int.md), mask\: [int](class_int.md)) [🔗](class_tileset.md)

Sets the collision mask for bodies in the given TileSet physics layer.

----

|void| **set_physics_layer_collision_priority**(layer_index\: [int](class_int.md), priority\: [float](class_float.md)) [🔗](class_tileset.md)

Sets the collision priority for bodies in the given TileSet physics layer.

----

|void| **set_physics_layer_physics_material**(layer_index\: [int](class_int.md), physics_material\: [PhysicsMaterial](class_physicsmaterial.md)) [🔗](class_tileset.md)

Sets the physics material for bodies in the given TileSet physics layer.

----

|void| **set_source_id**(source_id\: [int](class_int.md), new_source_id\: [int](class_int.md)) [🔗](class_tileset.md)

Changes a source's ID.

----

|void| **set_source_level_tile_proxy**(source_from\: [int](class_int.md), source_to\: [int](class_int.md)) [🔗](class_tileset.md)

Creates a source-level proxy for the given source ID. A proxy will map set of tile identifiers to another set of identifiers. Both the atlas coordinates ID and the alternative tile ID are kept the same when using source-level proxies.

Proxied tiles can be automatically replaced in TileMapLayer nodes using the editor.

----

|void| **set_terrain_color**(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_tileset.md)

Sets a terrain's color. This color is used for identifying the different terrains in the TileSet editor.

----

|void| **set_terrain_name**(terrain_set\: [int](class_int.md), terrain_index\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_tileset.md)

Sets a terrain's name.

----

|void| **set_terrain_set_mode**(terrain_set\: [int](class_int.md), mode\: [TerrainMode](class_tileset.md)) [🔗](class_tileset.md)

Sets a terrain mode. Each mode determines which bits of a tile shape is used to match the neighboring tiles' terrains.
