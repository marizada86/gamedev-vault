---
title: "MeshLibrary"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_meshlibrary.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_meshlibrary.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_meshlibrary.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e0787fd7e102430d9e2cad49ee462c840d7fbaa6d3a3211fc7d1f07e0c85b29b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MeshLibrary

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Library of meshes.

## Description

A library of meshes. Contains a list of [Mesh](class_mesh.md) resources, each with a name and ID. Each item can also include collision and navigation shapes. This resource is used in [GridMap](class_gridmap.md).

## Tutorials

- [3D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-3d-demo/)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

## Properties

| [String](class_string.md) | [item/{index}/category](class_meshlibrary.md) | `&""` |
| --- | --- | --- |
| [Mesh](class_mesh.md) | [item/{index}/mesh](class_meshlibrary.md) |  |
| [int](class_int.md) | [item/{index}/mesh_cast_shadow](class_meshlibrary.md) | `1` |
| [Transform3D](class_transform3d.md) | [item/{index}/mesh_transform](class_meshlibrary.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| [String](class_string.md) | [item/{index}/name](class_meshlibrary.md) | `""` |
| [int](class_int.md) | [item/{index}/navigation_layers](class_meshlibrary.md) | `1` |
| [NavigationMesh](class_navigationmesh.md) | [item/{index}/navigation_mesh](class_meshlibrary.md) |  |
| [Transform3D](class_transform3d.md) | [item/{index}/navigation_mesh_transform](class_meshlibrary.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| [Texture2D](class_texture2d.md) | [item/{index}/preview](class_meshlibrary.md) |  |
| [Array](class_array.md) | [item/{index}/shapes](class_meshlibrary.md) | `[]` |

## Methods

| \|void\| | [clear](class_meshlibrary.md)() |
| --- | --- |
| \|void\| | [create_item](class_meshlibrary.md)(id\: [int](class_int.md)) |
| [int](class_int.md) | [find_item_by_name](class_meshlibrary.md)(name\: [String](class_string.md)) \|const\| |
| [StringName](class_stringname.md) | [get_item_category](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_count](class_meshlibrary.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_item_list](class_meshlibrary.md)() \|const\| |
| [Mesh](class_mesh.md) | [get_item_mesh](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [ShadowCastingSetting](class_renderingserver.md) | [get_item_mesh_cast_shadow](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_item_mesh_transform](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_name](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_navigation_layers](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [NavigationMesh](class_navigationmesh.md) | [get_item_navigation_mesh](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_item_navigation_mesh_transform](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_item_preview](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [Array](class_array.md) | [get_item_shapes](class_meshlibrary.md)(id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_last_unused_item_id](class_meshlibrary.md)() \|const\| |
| \|void\| | [remove_item](class_meshlibrary.md)(id\: [int](class_int.md)) |
| \|void\| | [set_item_category](class_meshlibrary.md)(id\: [int](class_int.md), category\: [StringName](class_stringname.md)) |
| \|void\| | [set_item_mesh](class_meshlibrary.md)(id\: [int](class_int.md), mesh\: [Mesh](class_mesh.md)) |
| \|void\| | [set_item_mesh_cast_shadow](class_meshlibrary.md)(id\: [int](class_int.md), shadow_casting_setting\: [ShadowCastingSetting](class_renderingserver.md)) |
| \|void\| | [set_item_mesh_transform](class_meshlibrary.md)(id\: [int](class_int.md), mesh_transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [set_item_name](class_meshlibrary.md)(id\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_item_navigation_layers](class_meshlibrary.md)(id\: [int](class_int.md), navigation_layers\: [int](class_int.md)) |
| \|void\| | [set_item_navigation_mesh](class_meshlibrary.md)(id\: [int](class_int.md), navigation_mesh\: [NavigationMesh](class_navigationmesh.md)) |
| \|void\| | [set_item_navigation_mesh_transform](class_meshlibrary.md)(id\: [int](class_int.md), navigation_mesh\: [Transform3D](class_transform3d.md)) |
| \|void\| | [set_item_preview](class_meshlibrary.md)(id\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_item_shapes](class_meshlibrary.md)(id\: [int](class_int.md), shapes\: [Array](class_array.md)) |

----

## Property Descriptions

[String](class_string.md) **item/{index}/category** = `&""` [🔗](class_meshlibrary.md)

The item's category. Used to organize meshes in the [GridMap](class_gridmap.md) editor. A category can include `/` as a delimiter to create subcategories.

----

[Mesh](class_mesh.md) **item/{index}/mesh** [🔗](class_meshlibrary.md)

The item's mesh. Used by other parts of the engine (e.g. [GridMap](class_gridmap.md), which displays them in a 3D tile).

----

[int](class_int.md) **item/{index}/mesh_cast_shadow** = `1` [🔗](class_meshlibrary.md)

The shadow casting mode used by the item's mesh. See [ShadowCastingSetting](class_renderingserver.md).

----

[Transform3D](class_transform3d.md) **item/{index}/mesh_transform** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_meshlibrary.md)

The transform to apply to the item's mesh.

----

[String](class_string.md) **item/{index}/name** = `""` [🔗](class_meshlibrary.md)

The item's name, shown in the editor. It can also be used to look up the item later using [find_item_by_name()](class_meshlibrary.md).

----

[int](class_int.md) **item/{index}/navigation_layers** = `1` [🔗](class_meshlibrary.md)

The item's navigation layers bitmask.

----

[NavigationMesh](class_navigationmesh.md) **item/{index}/navigation_mesh** [🔗](class_meshlibrary.md)

The item's navigation mesh.

----

[Transform3D](class_transform3d.md) **item/{index}/navigation_mesh_transform** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_meshlibrary.md)

The transform to apply to the item's navigation mesh.

----

[Texture2D](class_texture2d.md) **item/{index}/preview** [🔗](class_meshlibrary.md)

The texture to use as the item's preview icon in the editor.

----

[Array](class_array.md) **item/{index}/shapes** = `[]` [🔗](class_meshlibrary.md)

The item's collision shapes. The array should consist of [Shape3D](class_shape3d.md) objects, each followed by a [Transform3D](class_transform3d.md) that will be applied to it. For shapes that should not have a transform, use [Transform3D.IDENTITY](class_transform3d.md).

----

## Method Descriptions

|void| **clear**() [🔗](class_meshlibrary.md)

Clears the library.

----

|void| **create_item**(id\: [int](class_int.md)) [🔗](class_meshlibrary.md)

Creates a new item in the library with the given ID.

You can get an unused ID from [get_last_unused_item_id()](class_meshlibrary.md).

----

[int](class_int.md) **find_item_by_name**(name\: [String](class_string.md)) |const| [🔗](class_meshlibrary.md)

Returns the first item with the given name, or `-1` if no item is found.

----

[StringName](class_stringname.md) **get_item_category**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the category for a specific item `id`. See also [set_item_category()](class_meshlibrary.md).

----

[int](class_int.md) **get_item_count**() |const| [🔗](class_meshlibrary.md)

Returns the number of items present in the library.

----

[PackedInt32Array](class_packedint32array.md) **get_item_list**() |const| [🔗](class_meshlibrary.md)

Returns the list of item IDs in use.

----

[Mesh](class_mesh.md) **get_item_mesh**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the item's mesh.

----

[ShadowCastingSetting](class_renderingserver.md) **get_item_mesh_cast_shadow**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the item's shadow casting mode.

----

[Transform3D](class_transform3d.md) **get_item_mesh_transform**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the transform applied to the item's mesh.

----

[String](class_string.md) **get_item_name**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the item's name.

----

[int](class_int.md) **get_item_navigation_layers**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the item's navigation layers bitmask.

----

[NavigationMesh](class_navigationmesh.md) **get_item_navigation_mesh**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the item's navigation mesh.

----

[Transform3D](class_transform3d.md) **get_item_navigation_mesh_transform**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns the transform applied to the item's navigation mesh.

----

[Texture2D](class_texture2d.md) **get_item_preview**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

When running in the editor, returns a generated item preview (a 3D rendering in isometric perspective). When used in a running project, returns the manually-defined item preview which can be set using [set_item_preview()](class_meshlibrary.md). Returns an empty [Texture2D](class_texture2d.md) if no preview was manually set in a running project.

----

[Array](class_array.md) **get_item_shapes**(id\: [int](class_int.md)) |const| [🔗](class_meshlibrary.md)

Returns an item's collision shapes.

The array consists of each [Shape3D](class_shape3d.md) followed by its [Transform3D](class_transform3d.md).

----

[int](class_int.md) **get_last_unused_item_id**() |const| [🔗](class_meshlibrary.md)

Gets an unused ID for a new item.

----

|void| **remove_item**(id\: [int](class_int.md)) [🔗](class_meshlibrary.md)

Removes the item.

----

|void| **set_item_category**(id\: [int](class_int.md), category\: [StringName](class_stringname.md)) [🔗](class_meshlibrary.md)

Sets the `category` for a specific item `id` for organization in the [GridMap](class_gridmap.md) editor. A category can include `/` as a delimiter to create subcategories.

----

|void| **set_item_mesh**(id\: [int](class_int.md), mesh\: [Mesh](class_mesh.md)) [🔗](class_meshlibrary.md)

Sets the item's mesh.

----

|void| **set_item_mesh_cast_shadow**(id\: [int](class_int.md), shadow_casting_setting\: [ShadowCastingSetting](class_renderingserver.md)) [🔗](class_meshlibrary.md)

Sets the item's shadow casting mode to `shadow_casting_setting`.

----

|void| **set_item_mesh_transform**(id\: [int](class_int.md), mesh_transform\: [Transform3D](class_transform3d.md)) [🔗](class_meshlibrary.md)

Sets the transform to apply to the item's mesh.

----

|void| **set_item_name**(id\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_meshlibrary.md)

Sets the item's name.

This name is shown in the editor. It can also be used to look up the item later using [find_item_by_name()](class_meshlibrary.md).

----

|void| **set_item_navigation_layers**(id\: [int](class_int.md), navigation_layers\: [int](class_int.md)) [🔗](class_meshlibrary.md)

Sets the item's navigation layers bitmask.

----

|void| **set_item_navigation_mesh**(id\: [int](class_int.md), navigation_mesh\: [NavigationMesh](class_navigationmesh.md)) [🔗](class_meshlibrary.md)

Sets the item's navigation mesh.

----

|void| **set_item_navigation_mesh_transform**(id\: [int](class_int.md), navigation_mesh\: [Transform3D](class_transform3d.md)) [🔗](class_meshlibrary.md)

Sets the transform to apply to the item's navigation mesh.

----

|void| **set_item_preview**(id\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_meshlibrary.md)

Sets a texture to use as the item's preview icon in the editor.

----

|void| **set_item_shapes**(id\: [int](class_int.md), shapes\: [Array](class_array.md)) [🔗](class_meshlibrary.md)

Sets an item's collision shapes.

The array should consist of [Shape3D](class_shape3d.md) objects, each followed by a [Transform3D](class_transform3d.md) that will be applied to it. For shapes that should not have a transform, use [Transform3D.IDENTITY](class_transform3d.md).
