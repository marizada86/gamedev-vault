---
title: "TileMap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tilemap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tilemap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tilemap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bd1b7eacfab255dc91b58095da48ee3f37fd56a747f8fbe43defa2910a742580
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TileMap

**Deprecated:** Use multiple [TileMapLayer](class_tilemaplayer.md) nodes instead. To convert a TileMap to a set of TileMapLayer nodes, open the TileMap bottom panel with the node selected, click the toolbox icon in the toolbar and choose 'Extract TileMap layers as individual TileMapLayer nodes'.

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node for 2D tile-based maps.

## Description

Node for 2D tile-based maps. Tilemaps use a [TileSet](class_tileset.md) which contain a list of tiles which are used to create grid-based maps. A TileMap may have several layers, layouting tiles on top of each other.

For performance reasons, all TileMap updates are batched at the end of a frame. Notably, this means that scene tiles from a [TileSetScenesCollectionSource](class_tilesetscenescollectionsource.md) may be initialized after their parent. This is only queued when inside the scene tree.

To force an update earlier on, call [update_internals()](class_tilemap.md).

**Note:** For performance and compatibility reasons, the coordinates serialized by **TileMap** are limited to 16-bit signed integers, i.e. the range for X and Y coordinates is from `-32768` to `32767`. When saving tile data, tiles outside this range are wrapped.

## Tutorials

- [Using Tilemaps](../tutorials/2d/using_tilemaps.md)

- [2D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-2d-demo/)

- [2D Isometric Demo](https://store.godotengine.org/asset/godot-foundation/isometric-game-demo/)

- [2D Hexagonal Demo](https://store.godotengine.org/asset/godot-foundation/hexagonal-game-demo/)

- [2D Grid-based Navigation with AStarGrid2D Demo](https://store.godotengine.org/asset/godot-foundation/grid-based-navigation-with-astargrid2d-demo/)

- [2D Role Playing Game (RPG) Demo](https://store.godotengine.org/asset/godot-foundation/role-playing-game-demo/)

- [2D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-2d-demo/)

- [2D Dynamic TileMap Layers Demo](https://store.godotengine.org/asset/godot-foundation/dynamic-tilemap-layers-demo/)

## Properties

| [bool](class_bool.md) | [collision_animatable](class_tilemap.md) | `false` |
| --- | --- | --- |
| [VisibilityMode](class_tilemap.md) | [collision_visibility_mode](class_tilemap.md) | `0` |
| [VisibilityMode](class_tilemap.md) | [navigation_visibility_mode](class_tilemap.md) | `0` |
| [int](class_int.md) | [rendering_quadrant_size](class_tilemap.md) | `16` |
| [TileSet](class_tileset.md) | [tile_set](class_tilemap.md) |  |

## Methods

| \|void\| | [_tile_data_runtime_update](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), tile_data\: [TileData](class_tiledata.md)) \|virtual\| |
| --- | --- |
| [bool](class_bool.md) | [_use_tile_data_runtime_update](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md)) \|virtual\| |
| \|void\| | [add_layer](class_tilemap.md)(to_position\: [int](class_int.md)) |
| \|void\| | [clear](class_tilemap.md)() |
| \|void\| | [clear_layer](class_tilemap.md)(layer\: [int](class_int.md)) |
| \|void\| | [erase_cell](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md)) |
| \|void\| | [fix_invalid_tiles](class_tilemap.md)() |
| \|void\| | [force_update](class_tilemap.md)(layer\: [int](class_int.md) = -1) |
| [int](class_int.md) | [get_cell_alternative_tile](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) \|const\| |
| [Vector2i](class_vector2i.md) | [get_cell_atlas_coords](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [get_cell_source_id](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) \|const\| |
| [TileData](class_tiledata.md) | [get_cell_tile_data](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) \|const\| |
| [Vector2i](class_vector2i.md) | [get_coords_for_body_rid](class_tilemap.md)(body\: [RID](class_rid.md)) |
| [int](class_int.md) | [get_layer_for_body_rid](class_tilemap.md)(body\: [RID](class_rid.md)) |
| [Color](class_color.md) | [get_layer_modulate](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_layer_name](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_layer_navigation_map](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_layer_y_sort_origin](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_layer_z_index](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_layers_count](class_tilemap.md)() \|const\| |
| [RID](class_rid.md) | [get_navigation_map](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_neighbor_cell](class_tilemap.md)(coords\: [Vector2i](class_vector2i.md), neighbor\: [CellNeighbor](class_tileset.md)) \|const\| |
| [TileMapPattern](class_tilemappattern.md) | [get_pattern](class_tilemap.md)(layer\: [int](class_int.md), coords_array\: [Array](class_array.md)\[[Vector2i](class_vector2i.md)\]) |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_surrounding_cells](class_tilemap.md)(coords\: [Vector2i](class_vector2i.md)) |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_used_cells](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_used_cells_by_id](class_tilemap.md)(layer\: [int](class_int.md), source_id\: [int](class_int.md) = -1, atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), alternative_tile\: [int](class_int.md) = -1) \|const\| |
| [Rect2i](class_rect2i.md) | [get_used_rect](class_tilemap.md)() \|const\| |
| [bool](class_bool.md) | [is_cell_flipped_h](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_cell_flipped_v](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_cell_transposed](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_layer_enabled](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_layer_navigation_enabled](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_layer_y_sort_enabled](class_tilemap.md)(layer\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [local_to_map](class_tilemap.md)(local_position\: [Vector2](class_vector2.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [map_pattern](class_tilemap.md)(position_in_tilemap\: [Vector2i](class_vector2i.md), coords_in_pattern\: [Vector2i](class_vector2i.md), pattern\: [TileMapPattern](class_tilemappattern.md)) |
| [Vector2](class_vector2.md) | [map_to_local](class_tilemap.md)(map_position\: [Vector2i](class_vector2i.md)) \|const\| |
| \|void\| | [move_layer](class_tilemap.md)(layer\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [notify_runtime_tile_data_update](class_tilemap.md)(layer\: [int](class_int.md) = -1) |
| \|void\| | [remove_layer](class_tilemap.md)(layer\: [int](class_int.md)) |
| \|void\| | [set_cell](class_tilemap.md)(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), source_id\: [int](class_int.md) = -1, atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), alternative_tile\: [int](class_int.md) = 0) |
| \|void\| | [set_cells_terrain_connect](class_tilemap.md)(layer\: [int](class_int.md), cells\: [Array](class_array.md)\[[Vector2i](class_vector2i.md)\], terrain_set\: [int](class_int.md), terrain\: [int](class_int.md), ignore_empty_terrains\: [bool](class_bool.md) = true) |
| \|void\| | [set_cells_terrain_path](class_tilemap.md)(layer\: [int](class_int.md), path\: [Array](class_array.md)\[[Vector2i](class_vector2i.md)\], terrain_set\: [int](class_int.md), terrain\: [int](class_int.md), ignore_empty_terrains\: [bool](class_bool.md) = true) |
| \|void\| | [set_layer_enabled](class_tilemap.md)(layer\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_layer_modulate](class_tilemap.md)(layer\: [int](class_int.md), modulate\: [Color](class_color.md)) |
| \|void\| | [set_layer_name](class_tilemap.md)(layer\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_layer_navigation_enabled](class_tilemap.md)(layer\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_layer_navigation_map](class_tilemap.md)(layer\: [int](class_int.md), map\: [RID](class_rid.md)) |
| \|void\| | [set_layer_y_sort_enabled](class_tilemap.md)(layer\: [int](class_int.md), y_sort_enabled\: [bool](class_bool.md)) |
| \|void\| | [set_layer_y_sort_origin](class_tilemap.md)(layer\: [int](class_int.md), y_sort_origin\: [int](class_int.md)) |
| \|void\| | [set_layer_z_index](class_tilemap.md)(layer\: [int](class_int.md), z_index\: [int](class_int.md)) |
| \|void\| | [set_navigation_map](class_tilemap.md)(layer\: [int](class_int.md), map\: [RID](class_rid.md)) |
| \|void\| | [set_pattern](class_tilemap.md)(layer\: [int](class_int.md), position\: [Vector2i](class_vector2i.md), pattern\: [TileMapPattern](class_tilemappattern.md)) |
| \|void\| | [update_internals](class_tilemap.md)() |

----

## Signals

**changed**() [🔗](class_tilemap.md)

Emitted when the [TileSet](class_tileset.md) of this TileMap changes.

----

## Enumerations

enum **VisibilityMode**: [🔗](class_tilemap.md)

[VisibilityMode](class_tilemap.md) **VISIBILITY_MODE_DEFAULT** = `0`

Use the debug settings to determine visibility.

[VisibilityMode](class_tilemap.md) **VISIBILITY_MODE_FORCE_HIDE** = `2`

Always hide.

[VisibilityMode](class_tilemap.md) **VISIBILITY_MODE_FORCE_SHOW** = `1`

Always show.

----

## Property Descriptions

[bool](class_bool.md) **collision_animatable** = `false` [🔗](class_tilemap.md)

- |void| **set_collision_animatable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collision_animatable**()

If enabled, the TileMap will see its collisions synced to the physics tick and change its collision type from static to kinematic. This is required to create TileMap-based moving platform.

**Note:** Enabling [collision_animatable](class_tilemap.md) may have a small performance impact, only do it if the TileMap is moving and has colliding tiles.

----

[VisibilityMode](class_tilemap.md) **collision_visibility_mode** = `0` [🔗](class_tilemap.md)

- |void| **set_collision_visibility_mode**(value\: [VisibilityMode](class_tilemap.md))
- [VisibilityMode](class_tilemap.md) **get_collision_visibility_mode**()

Show or hide the TileMap's collision shapes. If set to [VISIBILITY_MODE_DEFAULT](class_tilemap.md), this depends on the show collision debug settings.

----

[VisibilityMode](class_tilemap.md) **navigation_visibility_mode** = `0` [🔗](class_tilemap.md)

- |void| **set_navigation_visibility_mode**(value\: [VisibilityMode](class_tilemap.md))
- [VisibilityMode](class_tilemap.md) **get_navigation_visibility_mode**()

Show or hide the TileMap's navigation meshes. If set to [VISIBILITY_MODE_DEFAULT](class_tilemap.md), this depends on the show navigation debug settings.

----

[int](class_int.md) **rendering_quadrant_size** = `16` [🔗](class_tilemap.md)

- |void| **set_rendering_quadrant_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_rendering_quadrant_size**()

The TileMap's quadrant size. A quadrant is a group of tiles to be drawn together on a single canvas item, for optimization purposes. [rendering_quadrant_size](class_tilemap.md) defines the length of a square's side, in the map's coordinate system, that forms the quadrant. Thus, the default quadrant size groups together `16 * 16 = 256` tiles.

The quadrant size does not apply on Y-sorted layers, as tiles are grouped by Y position instead in that case.

**Note:** As quadrants are created according to the map's coordinate system, the quadrant's "square shape" might not look like square in the TileMap's local coordinate system.

----

[TileSet](class_tileset.md) **tile_set** [🔗](class_tilemap.md)

- |void| **set_tileset**(value\: [TileSet](class_tileset.md))
- [TileSet](class_tileset.md) **get_tileset**()

The [TileSet](class_tileset.md) used by this **TileMap**. The textures, collisions, and additional behavior of all available tiles are stored here.

----

## Method Descriptions

|void| **_tile_data_runtime_update**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), tile_data\: [TileData](class_tiledata.md)) |virtual| [🔗](class_tilemap.md)

Called with a TileData object about to be used internally by the TileMap, allowing its modification at runtime.

This method is only called if [_use_tile_data_runtime_update()](class_tilemap.md) is implemented and returns `true` for the given tile `coords` and `layer`.

**Warning:** The `tile_data` object's sub-resources are the same as the one in the TileSet. Modifying them might impact the whole TileSet. Instead, make sure to duplicate those resources.

**Note:** If the properties of `tile_data` object should change over time, use [notify_runtime_tile_data_update()](class_tilemap.md) to notify the TileMap it needs an update.

----

[bool](class_bool.md) **_use_tile_data_runtime_update**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md)) |virtual| [🔗](class_tilemap.md)

Should return `true` if the tile at coordinates `coords` on layer `layer` requires a runtime update.

**Warning:** Make sure this function only return `true` when needed. Any tile processed at runtime without a need for it will imply a significant performance penalty.

**Note:** If the result of this function should changed, use [notify_runtime_tile_data_update()](class_tilemap.md) to notify the TileMap it needs an update.

----

|void| **add_layer**(to_position\: [int](class_int.md)) [🔗](class_tilemap.md)

Adds a layer at the given position `to_position` in the array. If `to_position` is negative, the position is counted from the end, with `-1` adding the layer at the end of the array.

----

|void| **clear**() [🔗](class_tilemap.md)

Clears all cells.

----

|void| **clear_layer**(layer\: [int](class_int.md)) [🔗](class_tilemap.md)

Clears all cells on the given layer.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **erase_cell**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md)) [🔗](class_tilemap.md)

Erases the cell on layer `layer` at coordinates `coords`.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **fix_invalid_tiles**() [🔗](class_tilemap.md)

Clears cells that do not exist in the tileset.

----

|void| **force_update**(layer\: [int](class_int.md) = -1) [🔗](class_tilemap.md)

**Deprecated:** Use [notify_runtime_tile_data_update()](class_tilemap.md) and/or [update_internals()](class_tilemap.md) instead.

Forces the TileMap and the layer `layer` to update.

----

[int](class_int.md) **get_cell_alternative_tile**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) |const| [🔗](class_tilemap.md)

Returns the tile alternative ID of the cell on layer `layer` at `coords`.

If `use_proxies` is `false`, ignores the [TileSet](class_tileset.md)'s tile proxies, returning the raw alternative identifier. See [TileSet.map_tile_proxy()](class_tileset.md).

If `layer` is negative, the layers are accessed from the last one.

----

[Vector2i](class_vector2i.md) **get_cell_atlas_coords**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) |const| [🔗](class_tilemap.md)

Returns the tile atlas coordinates ID of the cell on layer `layer` at coordinates `coords`. Returns `Vector2i(-1, -1)` if the cell does not exist.

If `use_proxies` is `false`, ignores the [TileSet](class_tileset.md)'s tile proxies, returning the raw atlas coordinate identifier. See [TileSet.map_tile_proxy()](class_tileset.md).

If `layer` is negative, the layers are accessed from the last one.

----

[int](class_int.md) **get_cell_source_id**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) |const| [🔗](class_tilemap.md)

Returns the tile source ID of the cell on layer `layer` at coordinates `coords`. Returns `-1` if the cell does not exist.

If `use_proxies` is `false`, ignores the [TileSet](class_tileset.md)'s tile proxies, returning the raw source identifier. See [TileSet.map_tile_proxy()](class_tileset.md).

If `layer` is negative, the layers are accessed from the last one.

----

[TileData](class_tiledata.md) **get_cell_tile_data**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) |const| [🔗](class_tilemap.md)

Returns the [TileData](class_tiledata.md) object associated with the given cell, or `null` if the cell does not exist or is not a [TileSetAtlasSource](class_tilesetatlassource.md).

If `layer` is negative, the layers are accessed from the last one.

```
func get_clicked_tile_power():
    var clicked_cell = tile_map.local_to_map(tile_map.get_local_mouse_position())
    var data = tile_map.get_cell_tile_data(0, clicked_cell)
    if data:
        return data.get_custom_data("power")
    else:
        return 0
```

If `use_proxies` is `false`, ignores the [TileSet](class_tileset.md)'s tile proxies. See [TileSet.map_tile_proxy()](class_tileset.md).

----

[Vector2i](class_vector2i.md) **get_coords_for_body_rid**(body\: [RID](class_rid.md)) [🔗](class_tilemap.md)

Returns the coordinates of the tile for given physics body RID. Such RID can be retrieved from [KinematicCollision2D.get_collider_rid()](class_kinematiccollision2d.md), when colliding with a tile.

----

[int](class_int.md) **get_layer_for_body_rid**(body\: [RID](class_rid.md)) [🔗](class_tilemap.md)

Returns the tilemap layer of the tile for given physics body RID. Such RID can be retrieved from [KinematicCollision2D.get_collider_rid()](class_kinematiccollision2d.md), when colliding with a tile.

----

[Color](class_color.md) **get_layer_modulate**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns a TileMap layer's modulate.

If `layer` is negative, the layers are accessed from the last one.

----

[String](class_string.md) **get_layer_name**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns a TileMap layer's name.

If `layer` is negative, the layers are accessed from the last one.

----

[RID](class_rid.md) **get_layer_navigation_map**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns the [RID](class_rid.md) of the [NavigationServer2D](class_navigationserver2d.md) navigation map assigned to the specified TileMap layer `layer`.

By default the TileMap uses the default [World2D](class_world2d.md) navigation map for the first TileMap layer. For each additional TileMap layer a new navigation map is created for the additional layer.

In order to make [NavigationAgent2D](class_navigationagent2d.md) switch between TileMap layer navigation maps use [NavigationAgent2D.set_navigation_map()](class_navigationagent2d.md) with the navigation map received from [get_layer_navigation_map()](class_tilemap.md).

If `layer` is negative, the layers are accessed from the last one.

----

[int](class_int.md) **get_layer_y_sort_origin**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns a TileMap layer's Y sort origin.

If `layer` is negative, the layers are accessed from the last one.

----

[int](class_int.md) **get_layer_z_index**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns a TileMap layer's Z-index value.

If `layer` is negative, the layers are accessed from the last one.

----

[int](class_int.md) **get_layers_count**() |const| [🔗](class_tilemap.md)

Returns the number of layers in the TileMap.

----

[RID](class_rid.md) **get_navigation_map**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

**Deprecated:** Use [get_layer_navigation_map()](class_tilemap.md) instead.

Returns the [RID](class_rid.md) of the [NavigationServer2D](class_navigationserver2d.md) navigation map assigned to the specified TileMap layer `layer`.

----

[Vector2i](class_vector2i.md) **get_neighbor_cell**(coords\: [Vector2i](class_vector2i.md), neighbor\: [CellNeighbor](class_tileset.md)) |const| [🔗](class_tilemap.md)

Returns the neighboring cell to the one at coordinates `coords`, identified by the `neighbor` direction. This method takes into account the different layouts a TileMap can take.

----

[TileMapPattern](class_tilemappattern.md) **get_pattern**(layer\: [int](class_int.md), coords_array\: [Array](class_array.md)\[[Vector2i](class_vector2i.md)\]) [🔗](class_tilemap.md)

Creates a new [TileMapPattern](class_tilemappattern.md) from the given layer and set of cells.

If `layer` is negative, the layers are accessed from the last one.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_surrounding_cells**(coords\: [Vector2i](class_vector2i.md)) [🔗](class_tilemap.md)

Returns the list of all neighbourings cells to the one at `coords`.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_used_cells**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns a [Vector2i](class_vector2i.md) array with the positions of all cells containing a tile in the given layer. A cell is considered empty if its source identifier equals -1, its atlas coordinates identifiers is `Vector2(-1, -1)` and its alternative identifier is -1.

If `layer` is negative, the layers are accessed from the last one.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_used_cells_by_id**(layer\: [int](class_int.md), source_id\: [int](class_int.md) = -1, atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), alternative_tile\: [int](class_int.md) = -1) |const| [🔗](class_tilemap.md)

Returns a [Vector2i](class_vector2i.md) array with the positions of all cells containing a tile in the given layer. Tiles may be filtered according to their source (`source_id`), their atlas coordinates (`atlas_coords`) or alternative id (`alternative_tile`).

If a parameter has its value set to the default one, this parameter is not used to filter a cell. Thus, if all parameters have their respective default value, this method returns the same result as [get_used_cells()](class_tilemap.md).

A cell is considered empty if its source identifier equals -1, its atlas coordinates identifiers is `Vector2(-1, -1)` and its alternative identifier is -1.

If `layer` is negative, the layers are accessed from the last one.

----

[Rect2i](class_rect2i.md) **get_used_rect**() |const| [🔗](class_tilemap.md)

Returns a rectangle enclosing the used (non-empty) tiles of the map, including all layers.

----

[bool](class_bool.md) **is_cell_flipped_h**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) |const| [🔗](class_tilemap.md)

Returns `true` if the cell on layer `layer` at coordinates `coords` is flipped horizontally. The result is valid only for atlas sources.

----

[bool](class_bool.md) **is_cell_flipped_v**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) |const| [🔗](class_tilemap.md)

Returns `true` if the cell on layer `layer` at coordinates `coords` is flipped vertically. The result is valid only for atlas sources.

----

[bool](class_bool.md) **is_cell_transposed**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), use_proxies\: [bool](class_bool.md) = false) |const| [🔗](class_tilemap.md)

Returns `true` if the cell on layer `layer` at coordinates `coords` is transposed. The result is valid only for atlas sources.

----

[bool](class_bool.md) **is_layer_enabled**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns if a layer is enabled.

If `layer` is negative, the layers are accessed from the last one.

----

[bool](class_bool.md) **is_layer_navigation_enabled**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns if a layer's built-in navigation regions generation is enabled.

----

[bool](class_bool.md) **is_layer_y_sort_enabled**(layer\: [int](class_int.md)) |const| [🔗](class_tilemap.md)

Returns if a layer Y-sorts its tiles.

If `layer` is negative, the layers are accessed from the last one.

----

[Vector2i](class_vector2i.md) **local_to_map**(local_position\: [Vector2](class_vector2.md)) |const| [🔗](class_tilemap.md)

Returns the map coordinates of the cell containing the given `local_position`. If `local_position` is in global coordinates, consider using [Node2D.to_local()](class_node2d.md) before passing it to this method. See also [map_to_local()](class_tilemap.md).

----

[Vector2i](class_vector2i.md) **map_pattern**(position_in_tilemap\: [Vector2i](class_vector2i.md), coords_in_pattern\: [Vector2i](class_vector2i.md), pattern\: [TileMapPattern](class_tilemappattern.md)) [🔗](class_tilemap.md)

Returns for the given coordinate `coords_in_pattern` in a [TileMapPattern](class_tilemappattern.md) the corresponding cell coordinates if the pattern was pasted at the `position_in_tilemap` coordinates (see [set_pattern()](class_tilemap.md)). This mapping is required as in half-offset tile shapes, the mapping might not work by calculating `position_in_tile_map + coords_in_pattern`.

----

[Vector2](class_vector2.md) **map_to_local**(map_position\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilemap.md)

Returns the centered position of a cell in the TileMap's local coordinate space. To convert the returned value into global coordinates, use [Node2D.to_global()](class_node2d.md). See also [local_to_map()](class_tilemap.md).

**Note:** This may not correspond to the visual position of the tile, i.e. it ignores the [TileData.texture_origin](class_tiledata.md) property of individual tiles.

----

|void| **move_layer**(layer\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_tilemap.md)

Moves the layer at index `layer` to the given position `to_position` in the array.

----

|void| **notify_runtime_tile_data_update**(layer\: [int](class_int.md) = -1) [🔗](class_tilemap.md)

Notifies the TileMap node that calls to [_use_tile_data_runtime_update()](class_tilemap.md) or [_tile_data_runtime_update()](class_tilemap.md) will lead to different results. This will thus trigger a TileMap update.

If `layer` is provided, only notifies changes for the given layer. Providing the `layer` argument (when applicable) is usually preferred for performance reasons.

**Warning:** Updating the TileMap is computationally expensive and may impact performance. Try to limit the number of calls to this function to avoid unnecessary update.

**Note:** This does not trigger a direct update of the TileMap, the update will be done at the end of the frame as usual (unless you call [update_internals()](class_tilemap.md)).

----

|void| **remove_layer**(layer\: [int](class_int.md)) [🔗](class_tilemap.md)

Removes the layer at index `layer`.

----

|void| **set_cell**(layer\: [int](class_int.md), coords\: [Vector2i](class_vector2i.md), source_id\: [int](class_int.md) = -1, atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), alternative_tile\: [int](class_int.md) = 0) [🔗](class_tilemap.md)

Sets the tile identifiers for the cell on layer `layer` at coordinates `coords`. Each tile of the [TileSet](class_tileset.md) is identified using three parts:

- The source identifier `source_id` identifies a [TileSetSource](class_tilesetsource.md) identifier. See [TileSet.set_source_id()](class_tileset.md),

- The atlas coordinates identifier `atlas_coords` identifies a tile coordinates in the atlas (if the source is a [TileSetAtlasSource](class_tilesetatlassource.md)). For [TileSetScenesCollectionSource](class_tilesetscenescollectionsource.md) it should always be `Vector2i(0, 0)`),

- The alternative tile identifier `alternative_tile` identifies a tile alternative in the atlas (if the source is a [TileSetAtlasSource](class_tilesetatlassource.md)), and the scene for a [TileSetScenesCollectionSource](class_tilesetscenescollectionsource.md).

If `source_id` is set to `-1`, `atlas_coords` to `Vector2i(-1, -1)` or `alternative_tile` to `-1`, the cell will be erased. An erased cell gets **all** its identifiers automatically set to their respective invalid values, namely `-1`, `Vector2i(-1, -1)` and `-1`.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_cells_terrain_connect**(layer\: [int](class_int.md), cells\: [Array](class_array.md)\[[Vector2i](class_vector2i.md)\], terrain_set\: [int](class_int.md), terrain\: [int](class_int.md), ignore_empty_terrains\: [bool](class_bool.md) = true) [🔗](class_tilemap.md)

Update all the cells in the `cells` coordinates array so that they use the given `terrain` for the given `terrain_set`. If an updated cell has the same terrain as one of its neighboring cells, this function tries to join the two. This function might update neighboring tiles if needed to create correct terrain transitions.

If `ignore_empty_terrains` is `true`, empty terrains will be ignored when trying to find the best fitting tile for the given terrain constraints.

If `layer` is negative, the layers are accessed from the last one.

**Note:** To work correctly, this method requires the TileMap's TileSet to have terrains set up with all required terrain combinations. Otherwise, it may produce unexpected results.

----

|void| **set_cells_terrain_path**(layer\: [int](class_int.md), path\: [Array](class_array.md)\[[Vector2i](class_vector2i.md)\], terrain_set\: [int](class_int.md), terrain\: [int](class_int.md), ignore_empty_terrains\: [bool](class_bool.md) = true) [🔗](class_tilemap.md)

Update all the cells in the `path` coordinates array so that they use the given `terrain` for the given `terrain_set`. The function will also connect two successive cell in the path with the same terrain. This function might update neighboring tiles if needed to create correct terrain transitions.

If `ignore_empty_terrains` is `true`, empty terrains will be ignored when trying to find the best fitting tile for the given terrain constraints.

If `layer` is negative, the layers are accessed from the last one.

**Note:** To work correctly, this method requires the TileMap's TileSet to have terrains set up with all required terrain combinations. Otherwise, it may produce unexpected results.

----

|void| **set_layer_enabled**(layer\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_tilemap.md)

Enables or disables the layer `layer`. A disabled layer is not processed at all (no rendering, no physics, etc.).

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_layer_modulate**(layer\: [int](class_int.md), modulate\: [Color](class_color.md)) [🔗](class_tilemap.md)

Sets a layer's color. It will be multiplied by tile's color and TileMap's modulate.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_layer_name**(layer\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_tilemap.md)

Sets a layer's name. This is mostly useful in the editor.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_layer_navigation_enabled**(layer\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_tilemap.md)

Enables or disables a layer's built-in navigation regions generation. Disable this if you need to bake navigation regions from a TileMap using a [NavigationRegion2D](class_navigationregion2d.md) node.

----

|void| **set_layer_navigation_map**(layer\: [int](class_int.md), map\: [RID](class_rid.md)) [🔗](class_tilemap.md)

Assigns `map` as a [NavigationServer2D](class_navigationserver2d.md) navigation map for the specified TileMap layer `layer`.

By default the TileMap uses the default [World2D](class_world2d.md) navigation map for the first TileMap layer. For each additional TileMap layer a new navigation map is created for the additional layer.

In order to make [NavigationAgent2D](class_navigationagent2d.md) switch between TileMap layer navigation maps use [NavigationAgent2D.set_navigation_map()](class_navigationagent2d.md) with the navigation map received from [get_layer_navigation_map()](class_tilemap.md).

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_layer_y_sort_enabled**(layer\: [int](class_int.md), y_sort_enabled\: [bool](class_bool.md)) [🔗](class_tilemap.md)

Enables or disables a layer's Y-sorting. If a layer is Y-sorted, the layer will behave as a CanvasItem node where each of its tile gets Y-sorted.

Y-sorted layers should usually be on different Z-index values than not Y-sorted layers, otherwise, each of those layer will be Y-sorted as whole with the Y-sorted one. This is usually an undesired behavior.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_layer_y_sort_origin**(layer\: [int](class_int.md), y_sort_origin\: [int](class_int.md)) [🔗](class_tilemap.md)

Sets a layer's Y-sort origin value. This Y-sort origin value is added to each tile's Y-sort origin value.

This allows, for example, to fake a different height level on each layer. This can be useful for top-down view games.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_layer_z_index**(layer\: [int](class_int.md), z_index\: [int](class_int.md)) [🔗](class_tilemap.md)

Sets a layers Z-index value. This Z-index is added to each tile's Z-index value.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **set_navigation_map**(layer\: [int](class_int.md), map\: [RID](class_rid.md)) [🔗](class_tilemap.md)

**Deprecated:** Use [set_layer_navigation_map()](class_tilemap.md) instead.

Assigns `map` as a [NavigationServer2D](class_navigationserver2d.md) navigation map for the specified TileMap layer `layer`.

----

|void| **set_pattern**(layer\: [int](class_int.md), position\: [Vector2i](class_vector2i.md), pattern\: [TileMapPattern](class_tilemappattern.md)) [🔗](class_tilemap.md)

Paste the given [TileMapPattern](class_tilemappattern.md) at the given `position` and `layer` in the tile map.

If `layer` is negative, the layers are accessed from the last one.

----

|void| **update_internals**() [🔗](class_tilemap.md)

Triggers a direct update of the TileMap. Usually, calling this function is not needed, as TileMap node updates automatically when one of its properties or cells is modified.

However, for performance reasons, those updates are batched and delayed to the end of the frame. Calling this function will force the TileMap to update right away instead.

**Warning:** Updating the TileMap is computationally expensive and may impact performance. Try to limit the number of updates and how many tiles they impact.
