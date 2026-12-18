---
title: "TileMapPattern"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tilemappattern.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tilemappattern.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tilemappattern.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a59861f3fc2282c2a4448dcbef92a32d522c34540b254bbec781775d26b4a8b3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TileMapPattern

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds a pattern to be copied from or pasted into [TileMap](class_tilemap.md)s.

## Description

This resource holds a set of cells to help bulk manipulations of [TileMap](class_tilemap.md).

A pattern always starts at the `(0, 0)` coordinates and cannot have cells with negative coordinates.

## Methods

| [int](class_int.md) | [get_cell_alternative_tile](class_tilemappattern.md)(coords\: [Vector2i](class_vector2i.md)) \|const\| |
| --- | --- |
| [Vector2i](class_vector2i.md) | [get_cell_atlas_coords](class_tilemappattern.md)(coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [int](class_int.md) | [get_cell_source_id](class_tilemappattern.md)(coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_size](class_tilemappattern.md)() \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_used_cells](class_tilemappattern.md)() \|const\| |
| [bool](class_bool.md) | [has_cell](class_tilemappattern.md)(coords\: [Vector2i](class_vector2i.md)) \|const\| |
| [bool](class_bool.md) | [is_empty](class_tilemappattern.md)() \|const\| |
| \|void\| | [remove_cell](class_tilemappattern.md)(coords\: [Vector2i](class_vector2i.md), update_size\: [bool](class_bool.md)) |
| \|void\| | [set_cell](class_tilemappattern.md)(coords\: [Vector2i](class_vector2i.md), source_id\: [int](class_int.md) = -1, atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), alternative_tile\: [int](class_int.md) = -1) |
| \|void\| | [set_size](class_tilemappattern.md)(size\: [Vector2i](class_vector2i.md)) |

----

## Method Descriptions

[int](class_int.md) **get_cell_alternative_tile**(coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilemappattern.md)

Returns the tile alternative ID of the cell at `coords`.

----

[Vector2i](class_vector2i.md) **get_cell_atlas_coords**(coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilemappattern.md)

Returns the tile atlas coordinates ID of the cell at `coords`.

----

[int](class_int.md) **get_cell_source_id**(coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilemappattern.md)

Returns the tile source ID of the cell at `coords`.

----

[Vector2i](class_vector2i.md) **get_size**() |const| [🔗](class_tilemappattern.md)

Returns the size, in cells, of the pattern.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_used_cells**() |const| [🔗](class_tilemappattern.md)

Returns the list of used cell coordinates in the pattern.

----

[bool](class_bool.md) **has_cell**(coords\: [Vector2i](class_vector2i.md)) |const| [🔗](class_tilemappattern.md)

Returns whether the pattern has a tile at the given coordinates.

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_tilemappattern.md)

Returns whether the pattern is empty or not.

----

|void| **remove_cell**(coords\: [Vector2i](class_vector2i.md), update_size\: [bool](class_bool.md)) [🔗](class_tilemappattern.md)

Remove the cell at the given coordinates.

----

|void| **set_cell**(coords\: [Vector2i](class_vector2i.md), source_id\: [int](class_int.md) = -1, atlas_coords\: [Vector2i](class_vector2i.md) = Vector2i(-1, -1), alternative_tile\: [int](class_int.md) = -1) [🔗](class_tilemappattern.md)

Sets the tile identifiers for the cell at coordinates `coords`. See [TileMap.set_cell()](class_tilemap.md).

----

|void| **set_size**(size\: [Vector2i](class_vector2i.md)) [🔗](class_tilemappattern.md)

Sets the size of the pattern.
