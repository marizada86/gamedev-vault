---
title: "TileData"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tiledata.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tiledata.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tiledata.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9155e12c27f9885831bf4d67bf4e337523464283b536fa22cd5a6da138290c5d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TileData

**Inherits:** [Object](class_object.md)

Settings for a single tile in a [TileSet](class_tileset.md).

## Description

**TileData** object represents a single tile in a [TileSet](class_tileset.md). It is usually edited using the tileset editor, but it can be modified at runtime using [TileMapLayer._tile_data_runtime_update()](class_tilemaplayer.md).

## Properties

| [bool](class_bool.md) | [flip_h](class_tiledata.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [flip_v](class_tiledata.md) | `false` |
| [Material](class_material.md) | [material](class_tiledata.md) |  |
| [Color](class_color.md) | [modulate](class_tiledata.md) | `Color(1, 1, 1, 1)` |
| [float](class_float.md) | [probability](class_tiledata.md) | `1.0` |
| [int](class_int.md) | [terrain](class_tiledata.md) | `-1` |
| [int](class_int.md) | [terrain_set](class_tiledata.md) | `-1` |
| [Vector2i](class_vector2i.md) | [texture_origin](class_tiledata.md) | `Vector2i(0, 0)` |
| [bool](class_bool.md) | [transpose](class_tiledata.md) | `false` |
| [int](class_int.md) | [y_sort_origin](class_tiledata.md) | `0` |
| [int](class_int.md) | [z_index](class_tiledata.md) | `0` |

## Methods

| \|void\| | [add_collision_polygon](class_tiledata.md)(layer_id\: [int](class_int.md)) |
| --- | --- |
| \|void\| | [add_occluder_polygon](class_tiledata.md)(layer_id\: [int](class_int.md)) |
| [float](class_float.md) | [get_collision_polygon_one_way_margin](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_collision_polygon_points](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_collision_polygons_count](class_tiledata.md)(layer_id\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_constant_angular_velocity](class_tiledata.md)(layer_id\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_constant_linear_velocity](class_tiledata.md)(layer_id\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_custom_data](class_tiledata.md)(layer_name\: [String](class_string.md)) \|const\| |
| [Variant](class_variant.md) | [get_custom_data_by_layer_id](class_tiledata.md)(layer_id\: [int](class_int.md)) \|const\| |
| [NavigationPolygon](class_navigationpolygon.md) | [get_navigation_polygon](class_tiledata.md)(layer_id\: [int](class_int.md), flip_h\: [bool](class_bool.md) = false, flip_v\: [bool](class_bool.md) = false, transpose\: [bool](class_bool.md) = false) \|const\| |
| [OccluderPolygon2D](class_occluderpolygon2d.md) | [get_occluder](class_tiledata.md)(layer_id\: [int](class_int.md), flip_h\: [bool](class_bool.md) = false, flip_v\: [bool](class_bool.md) = false, transpose\: [bool](class_bool.md) = false) \|const\| |
| [OccluderPolygon2D](class_occluderpolygon2d.md) | [get_occluder_polygon](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), flip_h\: [bool](class_bool.md) = false, flip_v\: [bool](class_bool.md) = false, transpose\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [get_occluder_polygons_count](class_tiledata.md)(layer_id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_terrain_peering_bit](class_tiledata.md)(peering_bit\: [CellNeighbor](class_tileset.md)) \|const\| |
| [bool](class_bool.md) | [has_custom_data](class_tiledata.md)(layer_name\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_collision_polygon_one_way](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_valid_terrain_peering_bit](class_tiledata.md)(peering_bit\: [CellNeighbor](class_tileset.md)) \|const\| |
| \|void\| | [remove_collision_polygon](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) |
| \|void\| | [remove_occluder_polygon](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) |
| \|void\| | [set_collision_polygon_one_way](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), one_way\: [bool](class_bool.md)) |
| \|void\| | [set_collision_polygon_one_way_margin](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), one_way_margin\: [float](class_float.md)) |
| \|void\| | [set_collision_polygon_points](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), polygon\: [PackedVector2Array](class_packedvector2array.md)) |
| \|void\| | [set_collision_polygons_count](class_tiledata.md)(layer_id\: [int](class_int.md), polygons_count\: [int](class_int.md)) |
| \|void\| | [set_constant_angular_velocity](class_tiledata.md)(layer_id\: [int](class_int.md), velocity\: [float](class_float.md)) |
| \|void\| | [set_constant_linear_velocity](class_tiledata.md)(layer_id\: [int](class_int.md), velocity\: [Vector2](class_vector2.md)) |
| \|void\| | [set_custom_data](class_tiledata.md)(layer_name\: [String](class_string.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_custom_data_by_layer_id](class_tiledata.md)(layer_id\: [int](class_int.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_navigation_polygon](class_tiledata.md)(layer_id\: [int](class_int.md), navigation_polygon\: [NavigationPolygon](class_navigationpolygon.md)) |
| \|void\| | [set_occluder](class_tiledata.md)(layer_id\: [int](class_int.md), occluder_polygon\: [OccluderPolygon2D](class_occluderpolygon2d.md)) |
| \|void\| | [set_occluder_polygon](class_tiledata.md)(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), polygon\: [OccluderPolygon2D](class_occluderpolygon2d.md)) |
| \|void\| | [set_occluder_polygons_count](class_tiledata.md)(layer_id\: [int](class_int.md), polygons_count\: [int](class_int.md)) |
| \|void\| | [set_terrain_peering_bit](class_tiledata.md)(peering_bit\: [CellNeighbor](class_tileset.md), terrain\: [int](class_int.md)) |

----

## Signals

**changed**() [🔗](class_tiledata.md)

Emitted when any of the properties are changed.

----

## Property Descriptions

[bool](class_bool.md) **flip_h** = `false` [🔗](class_tiledata.md)

- |void| **set_flip_h**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flip_h**()

If `true`, the tile will have its texture flipped horizontally.

----

[bool](class_bool.md) **flip_v** = `false` [🔗](class_tiledata.md)

- |void| **set_flip_v**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flip_v**()

If `true`, the tile will have its texture flipped vertically.

----

[Material](class_material.md) **material** [🔗](class_tiledata.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The [Material](class_material.md) to use for this **TileData**. This can be a [CanvasItemMaterial](class_canvasitemmaterial.md) to use the default shader, or a [ShaderMaterial](class_shadermaterial.md) to use a custom shader.

----

[Color](class_color.md) **modulate** = `Color(1, 1, 1, 1)` [🔗](class_tiledata.md)

- |void| **set_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_modulate**()

Color modulation of the tile.

----

[float](class_float.md) **probability** = `1.0` [🔗](class_tiledata.md)

- |void| **set_probability**(value\: [float](class_float.md))
- [float](class_float.md) **get_probability**()

Relative probability of this tile being selected when drawing a pattern of random tiles.

----

[int](class_int.md) **terrain** = `-1` [🔗](class_tiledata.md)

- |void| **set_terrain**(value\: [int](class_int.md))
- [int](class_int.md) **get_terrain**()

ID of the terrain from the terrain set that the tile uses.

----

[int](class_int.md) **terrain_set** = `-1` [🔗](class_tiledata.md)

- |void| **set_terrain_set**(value\: [int](class_int.md))
- [int](class_int.md) **get_terrain_set**()

ID of the terrain set that the tile uses.

----

[Vector2i](class_vector2i.md) **texture_origin** = `Vector2i(0, 0)` [🔗](class_tiledata.md)

- |void| **set_texture_origin**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_texture_origin**()

Offsets the position of where the tile is drawn.

----

[bool](class_bool.md) **transpose** = `false` [🔗](class_tiledata.md)

- |void| **set_transpose**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_transpose**()

If `true`, the tile will display transposed, i.e. with horizontal and vertical texture UVs swapped.

----

[int](class_int.md) **y_sort_origin** = `0` [🔗](class_tiledata.md)

- |void| **set_y_sort_origin**(value\: [int](class_int.md))
- [int](class_int.md) **get_y_sort_origin**()

Vertical point of the tile used for determining y-sorted order.

----

[int](class_int.md) **z_index** = `0` [🔗](class_tiledata.md)

- |void| **set_z_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_z_index**()

Ordering index of this tile, relative to [TileMapLayer](class_tilemaplayer.md).

----

## Method Descriptions

|void| **add_collision_polygon**(layer_id\: [int](class_int.md)) [🔗](class_tiledata.md)

Adds a collision polygon to the tile on the given TileSet physics layer.

----

|void| **add_occluder_polygon**(layer_id\: [int](class_int.md)) [🔗](class_tiledata.md)

Adds an occlusion polygon to the tile on the TileSet occlusion layer with index `layer_id`.

----

[float](class_float.md) **get_collision_polygon_one_way_margin**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns the one-way margin (for one-way platforms) of the polygon at index `polygon_index` for TileSet physics layer with index `layer_id`.

----

[PackedVector2Array](class_packedvector2array.md) **get_collision_polygon_points**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns the points of the polygon at index `polygon_index` for TileSet physics layer with index `layer_id`.

----

[int](class_int.md) **get_collision_polygons_count**(layer_id\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns how many polygons the tile has for TileSet physics layer with index `layer_id`.

----

[float](class_float.md) **get_constant_angular_velocity**(layer_id\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns the constant angular velocity applied to objects colliding with this tile.

----

[Vector2](class_vector2.md) **get_constant_linear_velocity**(layer_id\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns the constant linear velocity applied to objects colliding with this tile.

----

[Variant](class_variant.md) **get_custom_data**(layer_name\: [String](class_string.md)) |const| [🔗](class_tiledata.md)

Returns the custom data value for custom data layer named `layer_name`. To check if a custom data layer exists, use [has_custom_data()](class_tiledata.md).

----

[Variant](class_variant.md) **get_custom_data_by_layer_id**(layer_id\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns the custom data value for custom data layer with index `layer_id`.

----

[NavigationPolygon](class_navigationpolygon.md) **get_navigation_polygon**(layer_id\: [int](class_int.md), flip_h\: [bool](class_bool.md) = false, flip_v\: [bool](class_bool.md) = false, transpose\: [bool](class_bool.md) = false) |const| [🔗](class_tiledata.md)

Returns the navigation polygon of the tile for the TileSet navigation layer with index `layer_id`.

`flip_h`, `flip_v`, and `transpose` allow transforming the returned polygon.

----

[OccluderPolygon2D](class_occluderpolygon2d.md) **get_occluder**(layer_id\: [int](class_int.md), flip_h\: [bool](class_bool.md) = false, flip_v\: [bool](class_bool.md) = false, transpose\: [bool](class_bool.md) = false) |const| [🔗](class_tiledata.md)

**Deprecated:** Use [get_occluder_polygon()](class_tiledata.md) instead.

Returns the occluder polygon of the tile for the TileSet occlusion layer with index `layer_id`.

`flip_h`, `flip_v`, and `transpose` allow transforming the returned polygon.

----

[OccluderPolygon2D](class_occluderpolygon2d.md) **get_occluder_polygon**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), flip_h\: [bool](class_bool.md) = false, flip_v\: [bool](class_bool.md) = false, transpose\: [bool](class_bool.md) = false) |const| [🔗](class_tiledata.md)

Returns the occluder polygon at index `polygon_index` from the TileSet occlusion layer with index `layer_id`.

The `flip_h`, `flip_v`, and `transpose` parameters can be `true` to transform the returned polygon.

----

[int](class_int.md) **get_occluder_polygons_count**(layer_id\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns the number of occluder polygons of the tile in the TileSet occlusion layer with index `layer_id`.

----

[int](class_int.md) **get_terrain_peering_bit**(peering_bit\: [CellNeighbor](class_tileset.md)) |const| [🔗](class_tiledata.md)

Returns the tile's terrain bit for the given `peering_bit` direction. To check that a direction is valid, use [is_valid_terrain_peering_bit()](class_tiledata.md).

----

[bool](class_bool.md) **has_custom_data**(layer_name\: [String](class_string.md)) |const| [🔗](class_tiledata.md)

Returns whether there exists a custom data layer named `layer_name`.

----

[bool](class_bool.md) **is_collision_polygon_one_way**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) |const| [🔗](class_tiledata.md)

Returns whether one-way collisions are enabled for the polygon at index `polygon_index` for TileSet physics layer with index `layer_id`.

----

[bool](class_bool.md) **is_valid_terrain_peering_bit**(peering_bit\: [CellNeighbor](class_tileset.md)) |const| [🔗](class_tiledata.md)

Returns whether the given `peering_bit` direction is valid for this tile.

----

|void| **remove_collision_polygon**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) [🔗](class_tiledata.md)

Removes the polygon at index `polygon_index` for TileSet physics layer with index `layer_id`.

----

|void| **remove_occluder_polygon**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md)) [🔗](class_tiledata.md)

Removes the polygon at index `polygon_index` for TileSet occlusion layer with index `layer_id`.

----

|void| **set_collision_polygon_one_way**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), one_way\: [bool](class_bool.md)) [🔗](class_tiledata.md)

Enables/disables one-way collisions on the polygon at index `polygon_index` for TileSet physics layer with index `layer_id`.

----

|void| **set_collision_polygon_one_way_margin**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), one_way_margin\: [float](class_float.md)) [🔗](class_tiledata.md)

Sets the one-way margin (for one-way platforms) of the polygon at index `polygon_index` for TileSet physics layer with index `layer_id`.

----

|void| **set_collision_polygon_points**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), polygon\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_tiledata.md)

Sets the points of the polygon at index `polygon_index` for TileSet physics layer with index `layer_id`.

----

|void| **set_collision_polygons_count**(layer_id\: [int](class_int.md), polygons_count\: [int](class_int.md)) [🔗](class_tiledata.md)

Sets the polygons count for TileSet physics layer with index `layer_id`.

----

|void| **set_constant_angular_velocity**(layer_id\: [int](class_int.md), velocity\: [float](class_float.md)) [🔗](class_tiledata.md)

Sets the constant angular velocity. This does not rotate the tile. This angular velocity is applied to objects colliding with this tile.

----

|void| **set_constant_linear_velocity**(layer_id\: [int](class_int.md), velocity\: [Vector2](class_vector2.md)) [🔗](class_tiledata.md)

Sets the constant linear velocity. This does not move the tile. This linear velocity is applied to objects colliding with this tile. This is useful to create conveyor belts.

----

|void| **set_custom_data**(layer_name\: [String](class_string.md), value\: [Variant](class_variant.md)) [🔗](class_tiledata.md)

Sets the tile's custom data value for the TileSet custom data layer with name `layer_name`.

----

|void| **set_custom_data_by_layer_id**(layer_id\: [int](class_int.md), value\: [Variant](class_variant.md)) [🔗](class_tiledata.md)

Sets the tile's custom data value for the TileSet custom data layer with index `layer_id`.

----

|void| **set_navigation_polygon**(layer_id\: [int](class_int.md), navigation_polygon\: [NavigationPolygon](class_navigationpolygon.md)) [🔗](class_tiledata.md)

Sets the navigation polygon for the TileSet navigation layer with index `layer_id`.

----

|void| **set_occluder**(layer_id\: [int](class_int.md), occluder_polygon\: [OccluderPolygon2D](class_occluderpolygon2d.md)) [🔗](class_tiledata.md)

**Deprecated:** Use [set_occluder_polygon()](class_tiledata.md) instead.

Sets the occluder for the TileSet occlusion layer with index `layer_id`.

----

|void| **set_occluder_polygon**(layer_id\: [int](class_int.md), polygon_index\: [int](class_int.md), polygon\: [OccluderPolygon2D](class_occluderpolygon2d.md)) [🔗](class_tiledata.md)

Sets the occluder for polygon with index `polygon_index` in the TileSet occlusion layer with index `layer_id`.

----

|void| **set_occluder_polygons_count**(layer_id\: [int](class_int.md), polygons_count\: [int](class_int.md)) [🔗](class_tiledata.md)

Sets the occluder polygon count in the TileSet occlusion layer with index `layer_id`.

----

|void| **set_terrain_peering_bit**(peering_bit\: [CellNeighbor](class_tileset.md), terrain\: [int](class_int.md)) [🔗](class_tiledata.md)

Sets the tile's terrain bit for the given `peering_bit` direction. To check that a direction is valid, use [is_valid_terrain_peering_bit()](class_tiledata.md).
