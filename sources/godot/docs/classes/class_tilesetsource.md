---
title: "TileSetSource"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tilesetsource.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tilesetsource.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tilesetsource.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5ef7a9624e273d7c863816aa15d7f9688ff64441d29fba595d25e58db6e9fd0f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TileSetSource

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [TileSetAtlasSource](class_tilesetatlassource.md), [TileSetScenesCollectionSource](class_tilesetscenescollectionsource.md)

Exposes a set of tiles for a [TileSet](class_tileset.md) resource.

## Description

Exposes a set of tiles for a [TileSet](class_tileset.md) resource.

Tiles in a source are indexed with two IDs, coordinates ID (of type Vector2i) and an alternative ID (of type int), named according to their use in the [TileSetAtlasSource](class_tilesetatlassource.md) class.

Depending on the TileSet source type, those IDs might have restrictions on their values, this is why the base **TileSetSource** class only exposes getters for them.

You can iterate over all tiles exposed by a TileSetSource by first iterating over coordinates IDs using [get_tiles_count()](class_tilesetsource.md) and [get_tile_id()](class_tilesetsource.md), then over alternative IDs using [get_alternative_tiles_count()](class_tilesetsource.md) and [get_alternative_tile_id()](class_tilesetsource.md).

**Warning:** **TileSetSource** can only be added to one TileSet at the same time. Calling [TileSet.add_source()](class_tileset.md) on a second [TileSet](class_tileset.md) will remove the source from the first one.

## Methods

| [int](class_int.md) | [get_alternative_tile_id](class_tilesetsource.md)(atlas_coords\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_alternative_tiles_count](class_tilesetsource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_tile_id](class_tilesetsource.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tiles_count](class_tilesetsource.md)() \|const\| |
| [bool](class_bool.md) | [has_alternative_tile](class_tilesetsource.md)(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_tile](class_tilesetsource.md)(atlas_coords\: [Vector2i](class_vector2i.md)) \|const\| |

----

## Method Descriptions

[int](class_int.md) **get_alternative_tile_id**(atlas_coords\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) |const| [🔗](class_tilesetsource.md)

Returns the alternative ID for the tile with coordinates ID `atlas_coords` at index `index`.

----

[int](class_int.md) **get_alternative_tiles_count**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetsource.md)

Returns the number of alternatives tiles for the coordinates ID `atlas_coords`.

For [TileSetAtlasSource](class_tilesetatlassource.md), this always return at least 1, as the base tile with ID 0 is always part of the alternatives list.

Returns -1 if there is not tile at the given coords.

----

[Vector2i](class_vector2i.md) **get_tile_id**(index\: [int](class_int.md)) |const| [🔗](class_tilesetsource.md)

Returns the tile coordinates ID of the tile with index `index`.

----

[int](class_int.md) **get_tiles_count**() |const| [🔗](class_tilesetsource.md)

Returns how many tiles this atlas source defines (not including alternative tiles).

----

[bool](class_bool.md) **has_alternative_tile**(atlas_coords\: [Vector2i](class_vector2i.md), alternative_tile\: [int](class_int.md)) |const| [🔗](class_tilesetsource.md)

Returns if the base tile at coordinates `atlas_coords` has an alternative with ID `alternative_tile`.

----

[bool](class_bool.md) **has_tile**(atlas_coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilesetsource.md)

Returns if this atlas has a tile with coordinates ID `atlas_coords`.
