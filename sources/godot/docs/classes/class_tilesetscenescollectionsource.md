---
title: "TileSetScenesCollectionSource"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tilesetscenescollectionsource.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tilesetscenescollectionsource.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tilesetscenescollectionsource.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3f4c313dc06ffe89cecccba045515eb54f4eb0f38e8aca51f669d42eb126089f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TileSetScenesCollectionSource

**Inherits:** [TileSetSource](class_tilesetsource.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Exposes a set of scenes as tiles for a [TileSet](class_tileset.md) resource.

## Description

When placed on a [TileMapLayer](class_tilemaplayer.md), tiles from **TileSetScenesCollectionSource** will automatically instantiate an associated scene at the cell's position in the TileMapLayer.

Scenes are instantiated as children of the [TileMapLayer](class_tilemaplayer.md) after it enters the tree, at the end of the frame (their creation is deferred). If you add/remove a scene tile in the [TileMapLayer](class_tilemaplayer.md) that is already inside the tree, the [TileMapLayer](class_tilemaplayer.md) will automatically instantiate/free the scene accordingly.

**Note:** Scene tiles all occupy one tile slot and instead use alternate tile ID to identify scene index. [TileSetSource.get_tiles_count()](class_tilesetsource.md) will always return `1`. Use [get_scene_tiles_count()](class_tilesetscenescollectionsource.md) to get a number of scenes in a **TileSetScenesCollectionSource**.

Use this code if you want to find the scene path at a given tile in [TileMapLayer](class_tilemaplayer.md):

```gdscript
var source_id = tile_map_layer.get_cell_source_id(Vector2i(x, y))
if source_id > -1:
    var scene_source = tile_map_layer.tile_set.get_source(source_id)
    if scene_source is TileSetScenesCollectionSource:
        var alt_id = tile_map_layer.get_cell_alternative_tile(Vector2i(x, y))
        # The assigned PackedScene.
        var scene = scene_source.get_scene_tile_scene(alt_id)
```

```csharp
int sourceId = tileMapLayer.GetCellSourceId(new Vector2I(x, y));
if (sourceId > -1)
{
    TileSetSource source = tileMapLayer.TileSet.GetSource(sourceId);
    if (source is TileSetScenesCollectionSource sceneSource)
    {
        int altId = tileMapLayer.GetCellAlternativeTile(new Vector2I(x, y));
        // The assigned PackedScene.
        PackedScene scene = sceneSource.GetSceneTileScene(altId);
    }
}
```

## Methods

| [int](class_int.md) | [create_scene_tile](class_tilesetscenescollectionsource.md)(packed_scene\: [PackedScene](class_packedscene.md), id_override\: [int](class_int.md) = -1) |
| --- | --- |
| [int](class_int.md) | [get_next_scene_tile_id](class_tilesetscenescollectionsource.md)() \|const\| |
| [bool](class_bool.md) | [get_scene_tile_display_placeholder](class_tilesetscenescollectionsource.md)(id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_scene_tile_id](class_tilesetscenescollectionsource.md)(index\: [int](class_int.md)) |
| [PackedScene](class_packedscene.md) | [get_scene_tile_scene](class_tilesetscenescollectionsource.md)(id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_scene_tiles_count](class_tilesetscenescollectionsource.md)() |
| [bool](class_bool.md) | [has_scene_tile_id](class_tilesetscenescollectionsource.md)(id\: [int](class_int.md)) |
| \|void\| | [remove_scene_tile](class_tilesetscenescollectionsource.md)(id\: [int](class_int.md)) |
| \|void\| | [set_scene_tile_display_placeholder](class_tilesetscenescollectionsource.md)(id\: [int](class_int.md), display_placeholder\: [bool](class_bool.md)) |
| \|void\| | [set_scene_tile_id](class_tilesetscenescollectionsource.md)(id\: [int](class_int.md), new_id\: [int](class_int.md)) |
| \|void\| | [set_scene_tile_scene](class_tilesetscenescollectionsource.md)(id\: [int](class_int.md), packed_scene\: [PackedScene](class_packedscene.md)) |

----

## Method Descriptions

[int](class_int.md) **create_scene_tile**(packed_scene\: [PackedScene](class_packedscene.md), id_override\: [int](class_int.md) = -1) [🔗](class_tilesetscenescollectionsource.md)

Creates a scene-based tile out of the given scene.

Returns a newly generated unique ID.

----

[int](class_int.md) **get_next_scene_tile_id**() |const| [🔗](class_tilesetscenescollectionsource.md)

Returns the scene ID a following call to [create_scene_tile()](class_tilesetscenescollectionsource.md) would return.

----

[bool](class_bool.md) **get_scene_tile_display_placeholder**(id\: [int](class_int.md)) |const| [🔗](class_tilesetscenescollectionsource.md)

Returns whether the scene tile with `id` displays a placeholder in the editor.

----

[int](class_int.md) **get_scene_tile_id**(index\: [int](class_int.md)) [🔗](class_tilesetscenescollectionsource.md)

Returns the scene tile ID of the scene tile at `index`.

----

[PackedScene](class_packedscene.md) **get_scene_tile_scene**(id\: [int](class_int.md)) |const| [🔗](class_tilesetscenescollectionsource.md)

Returns the [PackedScene](class_packedscene.md) resource of scene tile with `id`.

----

[int](class_int.md) **get_scene_tiles_count**() [🔗](class_tilesetscenescollectionsource.md)

Returns the number or scene tiles this TileSet source has.

----

[bool](class_bool.md) **has_scene_tile_id**(id\: [int](class_int.md)) [🔗](class_tilesetscenescollectionsource.md)

Returns whether this TileSet source has a scene tile with `id`.

----

|void| **remove_scene_tile**(id\: [int](class_int.md)) [🔗](class_tilesetscenescollectionsource.md)

Remove the scene tile with `id`.

----

|void| **set_scene_tile_display_placeholder**(id\: [int](class_int.md), display_placeholder\: [bool](class_bool.md)) [🔗](class_tilesetscenescollectionsource.md)

Sets whether or not the scene tile with `id` should display a placeholder in the editor. This might be useful for scenes that are not visible.

----

|void| **set_scene_tile_id**(id\: [int](class_int.md), new_id\: [int](class_int.md)) [🔗](class_tilesetscenescollectionsource.md)

Changes a scene tile's ID from `id` to `new_id`. This will fail if there is already a tile with an ID equal to `new_id`.

----

|void| **set_scene_tile_scene**(id\: [int](class_int.md), packed_scene\: [PackedScene](class_packedscene.md)) [🔗](class_tilesetscenescollectionsource.md)

Assigns a [PackedScene](class_packedscene.md) resource to the scene tile with `id`. This will fail if the scene does not extend [CanvasItem](class_canvasitem.md), as positioning properties are needed to place the scene on the [TileMapLayer](class_tilemaplayer.md).
