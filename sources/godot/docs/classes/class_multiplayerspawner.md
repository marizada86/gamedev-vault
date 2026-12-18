---
title: "MultiplayerSpawner"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multiplayerspawner.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multiplayerspawner.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multiplayerspawner.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aa991feee899b4b0715134d61a99cd0575cfdb6ae6e014979e048bf329db28bc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiplayerSpawner

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

Automatically replicates spawnable nodes from the authority to other multiplayer peers.

## Description

Spawnable scenes can be configured in the editor or through code (see [add_spawnable_scene()](class_multiplayerspawner.md)).

Also supports custom node spawns through [spawn()](class_multiplayerspawner.md), calling [spawn_function](class_multiplayerspawner.md) on all peers.

Internally, **MultiplayerSpawner** uses [MultiplayerAPI.object_configuration_add()](class_multiplayerapi.md) to notify spawns passing the spawned node as the `object` and itself as the `configuration`, and [MultiplayerAPI.object_configuration_remove()](class_multiplayerapi.md) to notify despawns in a similar way.

## Properties

| [Callable](class_callable.md) | [spawn_function](class_multiplayerspawner.md) |  |
| --- | --- | --- |
| [int](class_int.md) | [spawn_limit](class_multiplayerspawner.md) | `0` |
| [NodePath](class_nodepath.md) | [spawn_path](class_multiplayerspawner.md) | `NodePath("")` |

## Methods

| \|void\| | [add_spawnable_scene](class_multiplayerspawner.md)(path\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [clear_spawnable_scenes](class_multiplayerspawner.md)() |
| [String](class_string.md) | [get_spawnable_scene](class_multiplayerspawner.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_spawnable_scene_count](class_multiplayerspawner.md)() \|const\| |
| [Node](class_node.md) | [spawn](class_multiplayerspawner.md)(data\: [Variant](class_variant.md) = null) |

----

## Signals

**despawned**(node\: [Node](class_node.md)) [🔗](class_multiplayerspawner.md)

Emitted when a spawnable scene or custom spawn was despawned by the multiplayer authority. Only called on remote peers.

----

**spawned**(node\: [Node](class_node.md)) [🔗](class_multiplayerspawner.md)

Emitted when a spawnable scene or custom spawn was spawned by the multiplayer authority. Only called on remote peers.

----

## Property Descriptions

[Callable](class_callable.md) **spawn_function** [🔗](class_multiplayerspawner.md)

- |void| **set_spawn_function**(value\: [Callable](class_callable.md))
- [Callable](class_callable.md) **get_spawn_function**()

Method called on all peers when a custom [spawn()](class_multiplayerspawner.md) is requested by the authority. Will receive the `data` parameter, and should return a [Node](class_node.md) that is not in the scene tree.

**Note:** The returned node should **not** be added to the scene with [Node.add_child()](class_node.md). This is done automatically.

----

[int](class_int.md) **spawn_limit** = `0` [🔗](class_multiplayerspawner.md)

- |void| **set_spawn_limit**(value\: [int](class_int.md))
- [int](class_int.md) **get_spawn_limit**()

Maximum number of nodes allowed to be spawned by this spawner. Includes both spawnable scenes and custom spawns.

When set to `0` (the default), there is no limit.

----

[NodePath](class_nodepath.md) **spawn_path** = `NodePath("")` [🔗](class_multiplayerspawner.md)

- |void| **set_spawn_path**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_spawn_path**()

Path to the spawn root. Spawnable scenes that are added as direct children are replicated to other peers.

----

## Method Descriptions

|void| **add_spawnable_scene**(path\: [String](class_string.md)) [🔗](class_multiplayerspawner.md)

Adds a scene path to spawnable scenes, making it automatically replicated from the multiplayer authority to other peers when added as children of the node pointed by [spawn_path](class_multiplayerspawner.md).

----

|void| **clear_spawnable_scenes**() [🔗](class_multiplayerspawner.md)

Clears all spawnable scenes. Does not despawn existing instances on remote peers.

----

[String](class_string.md) **get_spawnable_scene**(index\: [int](class_int.md)) |const| [🔗](class_multiplayerspawner.md)

Returns the spawnable scene path by index.

----

[int](class_int.md) **get_spawnable_scene_count**() |const| [🔗](class_multiplayerspawner.md)

Returns the count of spawnable scene paths.

----

[Node](class_node.md) **spawn**(data\: [Variant](class_variant.md) = null) [🔗](class_multiplayerspawner.md)

Requests a custom spawn, with `data` passed to [spawn_function](class_multiplayerspawner.md) on all peers. Returns the locally spawned node instance already inside the scene tree, and added as a child of the node pointed by [spawn_path](class_multiplayerspawner.md).

**Note:** Spawnable scenes are spawned automatically. [spawn()](class_multiplayerspawner.md) is only needed for custom spawns.
