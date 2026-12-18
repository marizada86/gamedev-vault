---
title: "SceneState"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scenestate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scenestate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scenestate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 22c11d59243946e9863014bafc632f8ab289861416bc53995386e6ce4d832c74
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SceneState

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides access to a scene file's information.

## Description

Maintains a list of resources, nodes, exported and overridden properties, and built-in scripts associated with a scene. They cannot be modified from a **SceneState**, only accessed. Useful for peeking into what a [PackedScene](class_packedscene.md) contains without instantiating it.

This class cannot be instantiated directly, it is retrieved for a given scene as the result of [PackedScene.get_state()](class_packedscene.md).

## Methods

| [SceneState](class_scenestate.md) | [get_base_scene_state](class_scenestate.md)() \|const\| |
| --- | --- |
| [Array](class_array.md) | [get_connection_binds](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_connection_count](class_scenestate.md)() \|const\| |
| [int](class_int.md) | [get_connection_flags](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_connection_method](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_connection_signal](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_connection_source](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_connection_target](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_connection_unbinds](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_node_count](class_scenestate.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_node_groups](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_node_index](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [PackedScene](class_packedscene.md) | [get_node_instance](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_node_instance_placeholder](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_node_name](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_node_owner_path](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_node_path](class_scenestate.md)(idx\: [int](class_int.md), for_parent\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [get_node_property_count](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_node_property_name](class_scenestate.md)(idx\: [int](class_int.md), prop_idx\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_node_property_value](class_scenestate.md)(idx\: [int](class_int.md), prop_idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_node_type](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_path](class_scenestate.md)() \|const\| |
| [bool](class_bool.md) | [is_node_instance_placeholder](class_scenestate.md)(idx\: [int](class_int.md)) \|const\| |

----

## Enumerations

enum **GenEditState**: [🔗](class_scenestate.md)

[GenEditState](class_scenestate.md) **GEN_EDIT_STATE_DISABLED** = `0`

If passed to [PackedScene.instantiate()](class_packedscene.md), blocks edits to the scene state.

[GenEditState](class_scenestate.md) **GEN_EDIT_STATE_INSTANCE** = `1`

If passed to [PackedScene.instantiate()](class_packedscene.md), provides inherited scene resources to the local scene.

**Note:** Only available in editor builds.

[GenEditState](class_scenestate.md) **GEN_EDIT_STATE_MAIN** = `2`

If passed to [PackedScene.instantiate()](class_packedscene.md), provides local scene resources to the local scene. Only the main scene should receive the main edit state.

**Note:** Only available in editor builds.

[GenEditState](class_scenestate.md) **GEN_EDIT_STATE_MAIN_INHERITED** = `3`

If passed to [PackedScene.instantiate()](class_packedscene.md), it's similar to [GEN_EDIT_STATE_MAIN](class_scenestate.md), but for the case where the scene is being instantiated to be the base of another one.

**Note:** Only available in editor builds.

----

## Method Descriptions

[SceneState](class_scenestate.md) **get_base_scene_state**() |const| [🔗](class_scenestate.md)

Returns the **SceneState** of the scene that this scene inherits from, or `null` if it doesn't inherit from any scene.

----

[Array](class_array.md) **get_connection_binds**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the list of bound parameters for the signal at `idx`.

----

[int](class_int.md) **get_connection_count**() |const| [🔗](class_scenestate.md)

Returns the number of signal connections in the scene.

The `idx` argument used to query connection metadata in other `get_connection_*` methods in the interval `[0, get_connection_count() - 1]`.

----

[int](class_int.md) **get_connection_flags**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the connection flags for the signal at `idx`. See [ConnectFlags](class_object.md) constants.

----

[StringName](class_stringname.md) **get_connection_method**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the method connected to the signal at `idx`.

----

[StringName](class_stringname.md) **get_connection_signal**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the name of the signal at `idx`.

----

[NodePath](class_nodepath.md) **get_connection_source**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the path to the node that owns the signal at `idx`, relative to the root node.

----

[NodePath](class_nodepath.md) **get_connection_target**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the path to the node that owns the method connected to the signal at `idx`, relative to the root node.

----

[int](class_int.md) **get_connection_unbinds**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the number of unbound parameters for the signal at `idx`.

----

[int](class_int.md) **get_node_count**() |const| [🔗](class_scenestate.md)

Returns the number of nodes in the scene.

The `idx` argument used to query node data in other `get_node_*` methods in the interval `[0, get_node_count() - 1]`.

----

[PackedStringArray](class_packedstringarray.md) **get_node_groups**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the list of group names associated with the node at `idx`.

----

[int](class_int.md) **get_node_index**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the node's index, which is its position relative to its siblings. This is only relevant and saved in scenes for cases where new nodes are added to an instantiated or inherited scene among siblings from the base scene. Despite the name, this index is not related to the `idx` argument used here and in other methods.

----

[PackedScene](class_packedscene.md) **get_node_instance**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns a [PackedScene](class_packedscene.md) for the node at `idx` (i.e. the whole branch starting at this node, with its child nodes and resources), or `null` if the node is not an instance.

----

[String](class_string.md) **get_node_instance_placeholder**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the path to the represented scene file if the node at `idx` is an [InstancePlaceholder](class_instanceplaceholder.md).

----

[StringName](class_stringname.md) **get_node_name**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the name of the node at `idx`.

----

[NodePath](class_nodepath.md) **get_node_owner_path**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the path to the owner of the node at `idx`, relative to the root node.

----

[NodePath](class_nodepath.md) **get_node_path**(idx\: [int](class_int.md), for_parent\: [bool](class_bool.md) = false) |const| [🔗](class_scenestate.md)

Returns the path to the node at `idx`.

If `for_parent` is `true`, returns the path of the `idx` node's parent instead.

----

[int](class_int.md) **get_node_property_count**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the number of exported or overridden properties for the node at `idx`.

The `prop_idx` argument used to query node property data in other `get_node_property_*` methods in the interval `[0, get_node_property_count() - 1]`.

----

[StringName](class_stringname.md) **get_node_property_name**(idx\: [int](class_int.md), prop_idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the name of the property at `prop_idx` for the node at `idx`.

----

[Variant](class_variant.md) **get_node_property_value**(idx\: [int](class_int.md), prop_idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the value of the property at `prop_idx` for the node at `idx`.

----

[StringName](class_stringname.md) **get_node_type**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns the type of the node at `idx`.

----

[String](class_string.md) **get_path**() |const| [🔗](class_scenestate.md)

Returns the resource path to the represented [PackedScene](class_packedscene.md).

----

[bool](class_bool.md) **is_node_instance_placeholder**(idx\: [int](class_int.md)) |const| [🔗](class_scenestate.md)

Returns `true` if the node at `idx` is an [InstancePlaceholder](class_instanceplaceholder.md).
