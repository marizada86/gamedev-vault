---
title: "TileSetAtlasSource"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tilesetatlassource.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tilesetatlassource.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tilesetatlassource.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f543e0809fab9bf4e55c43c0c7768edd4d13908e58f0d734d8b3d759132b21aa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TileSetAtlasSource

**Inherits:** [TileSetSource](class_tilesetsource.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exposes a 2D atlas texture as a set of tiles for a [TileSet](class_tileset.md) resource.

## Description

An atlas is a grid of tiles laid out on a texture. Each tile in the grid must be exposed using [create_tile()](class_tilesetatlassource.md). Those tiles are then indexed using their coordinates in the grid.

Each tile can also have a size in the grid coordinates, making it more or less cells in the atlas.

Alternatives version of a tile can be created using [create_alternative_tile()](class_tilesetatlassource.md), which are then indexed using an alternative ID. The main tile (the one in the grid), is accessed with an alternative ID equal to 0.

Each tile alternate has a set of properties that is defined by the source's [TileSet](class_tileset.md) layers. Those properties are stored in a TileData object that can be accessed and modified using [get_tile_data()](class_tilesetatlassource.md).

As TileData properties are stored directly in the TileSetAtlasSource resource, their properties might also be set using `TileSetAtlasSource.set("<coords_x>:<coords_y>/<alternative_id>/<tile_data_property>")`.

## Properties

| [Vector2i](class_vector2i.md) | [margins](class_tilesetatlassource.md) | `Vector2i(0, 0)` |
| --- | --- | --- |
| [Vector2i](class_vector2i.md) | [separation](class_tilesetatlassource.md) | `Vector2i(0, 0)` |
| [Texture2D](class_texture2d.md) | [texture](class_tilesetatlassource.md) |  |
| [Vector2i](class_vector2i.md) | [texture_region_size](class_tilesetatlassource.md) | `Vector2i(16, 16)` |
| [bool](class_bool.md) | [use_texture_padding](class_tilesetatlassource.md) | `true` |

## Methods

| \|void\| | [clear_tiles_outside_texture](class_tilesetatlassource.md)() |
| --- | --- |
| [int](class_int.md) | [create_alternative_tile](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), alternative_id_override\: [int](class_int.md) = -1) |
| \|void\| | [create_tile](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), size\: [Vector2i](class_vector2i.md) = Vector2i(1, 1)) |
| [Vector2i](class_vector2i.md) | [get_atlas_grid_size](class_tilesetatlassource.md)() \|const\| |
| [int](class_int.md) | [get_next_alternative_tile_id](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_runtime_texture](class_tilesetatlassource.md)() \|const\| |
| [Rect2i](class_rect2i.md) | [get_runtime_tile_texture_region](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), frame\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tile_animation_columns](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [float](class_float.md) | [get_tile_animation_frame_duration](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), frame_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tile_animation_frames_count](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [TileAnimationMode](class_tilesetatlassource.md) | [get_tile_animation_mode](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_tile_animation_separation](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [float](class_float.md) | [get_tile_animation_speed](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [float](class_float.md) | [get_tile_animation_total_duration](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_tile_at_coords](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [TileData](class_tiledata.md) | [get_tile_data](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_tile_size_in_atlas](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [Rect2i](class_rect2i.md) | [get_tile_texture_region](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), frame\: [int](class_int.md) = 0) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_tiles_to_be_removed_on_change](class_tilesetatlassource.md)(texture\: [Texture2D](class_texture2d.md), margins\: [Vector2i](class_vector2i.md), separation\: [Vector2i](class_vector2i.md), texture_region_size\: [Vector2i](class_vector2i.md)) |
| [bool](class_bool.md) | [has_room_for_tile](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), size\: [Vector2i](class_vector2i.md), animation_columns\: [int](class_int.md), animation_separation\: [Vector2i](class_vector2i.md), frames_count\: [int](class_int.md), ignored_tile\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1)) \|const\| |
| [bool](class_bool.md) | [has_tiles_outside_texture](class_tilesetatlassource.md)() \|const\| |
| \|void\| | [move_tile_in_atlas](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), new_atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), new_size\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1)) |
| \|void\| | [remove_alternative_tile](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md)) |
| \|void\| | [remove_tile](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_alternative_tile_id](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md), new_id\: [int](class_int.md)) |
| \|void\| | [set_tile_animation_columns](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), frame_columns\: [int](class_int.md)) |
| \|void\| | [set_tile_animation_frame_duration](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), frame_index\: [int](class_int.md), duration\: [float](class_float.md)) |
| \|void\| | [set_tile_animation_frames_count](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), frames_count\: [int](class_int.md)) |
| \|void\| | [set_tile_animation_mode](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), mode\: [TileAnimationMode](class_tilesetatlassource.md)) |
| \|void\| | [set_tile_animation_separation](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), separation\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_tile_animation_speed](class_tilesetatlassource.md)(atlas_coords\: [Vector2i](class_vector2i.md), speed\: [float](class_float.md)) |

----

## Enumerations

enum **TileAnimationMode**: [🔗](class_tilesetatlassource.md)

[TileAnimationMode](class_tilesetatlassource.md) **TILE_ANIMATION_MODE_DEFAULT** = `0`

Tile animations start at same time, looking identical.

[TileAnimationMode](class_tilesetatlassource.md) **TILE_ANIMATION_MODE_RANDOM_START_TIMES** = `1`

Tile animations start at random times, looking varied.

[TileAnimationMode](class_tilesetatlassource.md) **TILE_ANIMATION_MODE_MAX** = `2`

Represents the size of the [TileAnimationMode](class_tilesetatlassource.md) enum.

----

## Constants

**TRANSFORM_FLIP_H** = `4096` [🔗](class_tilesetatlassource.md)

Represents cell's horizontal flip flag. Should be used directly with [TileMapLayer](class_tilemaplayer.md) to flip placed tiles by altering their alternative IDs.

```
var alternate_id = $TileMapLayer.get_cell_alternative_tile(Vector2i(2, 2))
if not alternate_id & TileSetAtlasSource.TRANSFORM_FLIP_H:
    # If tile is not already flipped, flip it.
    $TileMapLayer.set_cell(Vector2i(2, 2), source_id, atlas_coords, alternate_id | TileSetAtlasSource.TRANSFORM_FLIP_H)
```

**Note:** These transformations can be combined to do the equivalent of 0, 90, 180, and 270 degree rotations, as shown below:

```
enum TileTransform {
    ROTATE_0 = 0,
    ROTATE_90 = TileSetAtlasSource.TRANSFORM_TRANSPOSE | TileSetAtlasSource.TRANSFORM_FLIP_H,
    ROTATE_180 = TileSetAtlasSource.TRANSFORM_FLIP_H | TileSetAtlasSource.TRANSFORM_FLIP_V,
    ROTATE_270 = TileSetAtlasSource.TRANSFORM_TRANSPOSE | TileSetAtlasSource.TRANSFORM_FLIP_V,
}
```

**TRANSFORM_FLIP_V** = `8192` [🔗](class_tilesetatlassource.md)

Represents cell's vertical flip flag. See [TRANSFORM_FLIP_H](class_tilesetatlassource.md) for usage.

**TRANSFORM_TRANSPOSE** = `16384` [🔗](class_tilesetatlassource.md)

Represents cell's transposed flag. See [TRANSFORM_FLIP_H](class_tilesetatlassource.md) for usage.

----

## Property Descriptions

[Vector2i](class_vector2i.md) **margins** = `Vector2i(0, 0)` [🔗](class_tilesetatlassource.md)

- |void| **set_margins**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_margins**()

Margins, in pixels, to offset the origin of the grid in the texture.

----

[Vector2i](class_vector2i.md) **separation** = `Vector2i(0, 0)` [🔗](class_tilesetatlassource.md)

- |void| **set_separation**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_separation**()

Separation, in pixels, between each tile texture region of the grid.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_tilesetatlassource.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The atlas texture.

----

[Vector2i](class_vector2i.md) **texture_region_size** = `Vector2i(16, 16)` [🔗](class_tilesetatlassource.md)

- |void| **set_texture_region_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_texture_region_size**()

The base tile size in the texture (in pixel). This size must be bigger than or equal to the TileSet's `tile_size` value.

----

[bool](class_bool.md) **use_texture_padding** = `true` [🔗](class_tilesetatlassource.md)

- |void| **set_use_texture_padding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_texture_padding**()

If `true`, generates an internal texture with an additional one pixel padding around each tile. Texture padding avoids a common artifact where lines appear between tiles.

Disabling this setting might lead a small performance improvement, as generating the internal texture requires both memory and processing time when the TileSetAtlasSource resource is modified.

----

## Method Descriptions

|void| **clear_tiles_outside_texture**() [🔗](class_tilesetatlassource.md)

Removes all tiles that don't fit the available texture area. This method iterates over all the source's tiles, so it's advised to use [has_tiles_outside_texture()](class_tilesetatlassource.md) beforehand.

----

[int](class_int.md) **create_alternative_tile**(atlas_coords\: [Vector2i](class_vector2i.md), alternative_id_override\: [int](class_int.md) = -1) [🔗](class_tilesetatlassource.md)

Creates an alternative tile for the tile at coordinates `atlas_coords`. If `alternative_id_override` is -1, give it an automatically generated unique ID, or assigns it the given ID otherwise.

Returns the new alternative identifier, or -1 if the alternative could not be created with a provided `alternative_id_override`.

----

|void| **create_tile**(atlas_coords\: [Vector2i](class_vector2i.md), size\: [Vector2i](class_vector2i.md) = Vector2i(1, 1)) [🔗](class_tilesetatlassource.md)

Creates a new tile at coordinates `atlas_coords` with the given `size`.

----

[Vector2i](class_vector2i.md) **get_atlas_grid_size**() |const| [🔗](class_tilesetatlassource.md)

Returns the atlas grid size, which depends on how many tiles can fit in the texture. It thus depends on the [texture](class_tilesetatlassource.md)'s size, the atlas [margins](class_tilesetatlassource.md), and the tiles' [texture_region_size](class_tilesetatlassource.md).

----

[int](class_int.md) **get_next_alternative_tile_id**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the alternative ID a following call to [create_alternative_tile()](class_tilesetatlassource.md) would return.

----

[Texture2D](class_texture2d.md) **get_runtime_texture**() |const| [🔗](class_tilesetatlassource.md)

If [use_texture_padding](class_tilesetatlassource.md) is `false`, returns [texture](class_tilesetatlassource.md). Otherwise, returns an internal [ImageTexture](class_imagetexture.md) created that includes the padding.

----

[Rect2i](class_rect2i.md) **get_runtime_tile_texture_region**(atlas_coords\: [Vector2i](class_vector2i.md), frame\: [int](class_int.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the region of the tile at coordinates `atlas_coords` for the given `frame` inside the texture returned by [get_runtime_texture()](class_tilesetatlassource.md).

**Note:** If [use_texture_padding](class_tilesetatlassource.md) is `false`, returns the same as [get_tile_texture_region()](class_tilesetatlassource.md).

----

[int](class_int.md) **get_tile_animation_columns**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns how many columns the tile at `atlas_coords` has in its animation layout.

----

[float](class_float.md) **get_tile_animation_frame_duration**(atlas_coords\: [Vector2i](class_vector2i.md), frame_index\: [int](class_int.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the animation frame duration of frame `frame_index` for the tile at coordinates `atlas_coords`.

----

[int](class_int.md) **get_tile_animation_frames_count**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns how many animation frames has the tile at coordinates `atlas_coords`.

----

[TileAnimationMode](class_tilesetatlassource.md) **get_tile_animation_mode**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the tile animation mode of the tile at `atlas_coords`. See also [set_tile_animation_mode()](class_tilesetatlassource.md).

----

[Vector2i](class_vector2i.md) **get_tile_animation_separation**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the separation (as in the atlas grid) between each frame of an animated tile at coordinates `atlas_coords`.

----

[float](class_float.md) **get_tile_animation_speed**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the animation speed of the tile at coordinates `atlas_coords`.

----

[float](class_float.md) **get_tile_animation_total_duration**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the sum of the sum of the frame durations of the tile at coordinates `atlas_coords`. This value needs to be divided by the animation speed to get the actual animation loop duration.

----

[Vector2i](class_vector2i.md) **get_tile_at_coords**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

If there is a tile covering the `atlas_coords` coordinates, returns the top-left coordinates of the tile (thus its coordinate ID). Returns `Vector2i(-1, -1)` otherwise.

----

[TileData](class_tiledata.md) **get_tile_data**(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the [TileData](class_tiledata.md) object for the given atlas coordinates and alternative ID.

----

[Vector2i](class_vector2i.md) **get_tile_size_in_atlas**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetatlassource.md)

Returns the size of the tile (in the grid coordinates system) at coordinates `atlas_coords`.

----

[Rect2i](class_rect2i.md) **get_tile_texture_region**(atlas_coords\: [Vector2i](class_vector2i.md), frame\: [int](class_int.md) = 0) |const| [🔗](class_tilesetatlassource.md)

Returns a tile's texture region in the atlas texture. For animated tiles, a `frame` argument might be provided for the different frames of the animation.

----

[PackedVector2Array](class_packedvector2array.md) **get_tiles_to_be_removed_on_change**(texture\: [Texture2D](class_texture2d.md), margins\: [Vector2i](class_vector2i.md), separation\: [Vector2i](class_vector2i.md), texture_region_size\: [Vector2i](class_vector2i.md)) [🔗](class_tilesetatlassource.md)

Returns an array of tiles coordinates ID that will be automatically removed when modifying one or several of those properties: `texture`, `margins`, `separation` or `texture_region_size`. This can be used to undo changes that would have caused tiles data loss.

----

[bool](class_bool.md) **has_room_for_tile**(atlas_coords\: [Vector2i](class_vector2i.md), size\: [Vector2i](class_vector2i.md), animation_columns\: [int](class_int.md), animation_separation\: [Vector2i](class_vector2i.md), frames_count\: [int](class_int.md), ignored_tile\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1)) |const| [🔗](class_tilesetatlassource.md)

Returns whether there is enough room in an atlas to create/modify a tile with the given properties. If `ignored_tile` is provided, act as is the given tile was not present in the atlas. This may be used when you want to modify a tile's properties.

----

[bool](class_bool.md) **has_tiles_outside_texture**() |const| [🔗](class_tilesetatlassource.md)

Checks if the source has any tiles that don't fit the texture area (either partially or completely).

----

|void| **move_tile_in_atlas**(atlas_coords\: [Vector2i](class_vector2i.md), new_atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), new_size\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1)) [🔗](class_tilesetatlassource.md)

Move the tile and its alternatives at the `atlas_coords` coordinates to the `new_atlas_coords` coordinates with the `new_size` size. This functions will fail if a tile is already present in the given area.

If `new_atlas_coords` is `Vector2i(-1, -1)`, keeps the tile's coordinates. If `new_size` is `Vector2i(-1, -1)`, keeps the tile's size.

To avoid an error, first check if a move is possible using [has_room_for_tile()](class_tilesetatlassource.md).

----

|void| **remove_alternative_tile**(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md)) [🔗](class_tilesetatlassource.md)

Remove a tile's alternative with alternative ID `alternative_tile`.

Calling this function with `alternative_tile` equals to 0 will fail, as the base tile alternative cannot be removed.

----

|void| **remove_tile**(atlas_coords\: [Vector2i](class_vector2i.md)) [🔗](class_tilesetatlassource.md)

Remove a tile and its alternative at coordinates `atlas_coords`.

----

|void| **set_alternative_tile_id**(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md), new_id\: [int](class_int.md)) [🔗](class_tilesetatlassource.md)

Change a tile's alternative ID from `alternative_tile` to `new_id`.

Calling this function with `new_id` of 0 will fail, as the base tile alternative cannot be moved.

----

|void| **set_tile_animation_columns**(atlas_coords\: [Vector2i](class_vector2i.md), frame_columns\: [int](class_int.md)) [🔗](class_tilesetatlassource.md)

Sets the number of columns in the animation layout of the tile at coordinates `atlas_coords`. If set to 0, then the different frames of the animation are laid out as a single horizontal line in the atlas.

----

|void| **set_tile_animation_frame_duration**(atlas_coords\: [Vector2i](class_vector2i.md), frame_index\: [int](class_int.md), duration\: [float](class_float.md)) [🔗](class_tilesetatlassource.md)

Sets the animation frame `duration` of frame `frame_index` for the tile at coordinates `atlas_coords`.

----

|void| **set_tile_animation_frames_count**(atlas_coords\: [Vector2i](class_vector2i.md), frames_count\: [int](class_int.md)) [🔗](class_tilesetatlassource.md)

Sets how many animation frames the tile at coordinates `atlas_coords` has.

----

|void| **set_tile_animation_mode**(atlas_coords\: [Vector2i](class_vector2i.md), mode\: [TileAnimationMode](class_tilesetatlassource.md)) [🔗](class_tilesetatlassource.md)

Sets the tile animation mode of the tile at `atlas_coords` to `mode`. See also [get_tile_animation_mode()](class_tilesetatlassource.md).

----

|void| **set_tile_animation_separation**(atlas_coords\: [Vector2i](class_vector2i.md), separation\: [Vector2i](class_vector2i.md)) [🔗](class_tilesetatlassource.md)

Sets the margin (in grid tiles) between each tile in the animation layout of the tile at coordinates `atlas_coords` has.

----

|void| **set_tile_animation_speed**(atlas_coords\: [Vector2i](class_vector2i.md), speed\: [float](class_float.md)) [🔗](class_tilesetatlassource.md)

Sets the animation speed of the tile at coordinates `atlas_coords` has.
