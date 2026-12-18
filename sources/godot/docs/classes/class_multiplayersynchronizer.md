---
title: "MultiplayerSynchronizer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multiplayersynchronizer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multiplayersynchronizer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multiplayersynchronizer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4b71a49f28f0d860bb84aa75ad0f8d57515e266da56c8281e9d854308c78b221
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiplayerSynchronizer

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

Synchronizes properties from the multiplayer authority to the remote peers.

## Description

By default, **MultiplayerSynchronizer** synchronizes configured properties to all peers.

Visibility can be handled directly with [set_visibility_for()](class_multiplayersynchronizer.md) or as-needed with [add_visibility_filter()](class_multiplayersynchronizer.md) and [update_visibility()](class_multiplayersynchronizer.md).

[MultiplayerSpawner](class_multiplayerspawner.md)s will handle nodes according to visibility of synchronizers as long as the node at [root_path](class_multiplayersynchronizer.md) was spawned by one.

Internally, **MultiplayerSynchronizer** uses [MultiplayerAPI.object_configuration_add()](class_multiplayerapi.md) to notify synchronization start passing the [Node](class_node.md) at [root_path](class_multiplayersynchronizer.md) as the `object` and itself as the `configuration`, and uses [MultiplayerAPI.object_configuration_remove()](class_multiplayerapi.md) to notify synchronization end in a similar way.

**Note:** Synchronization is not supported for [Object](class_object.md) type properties, like [Resource](class_resource.md). Properties that are unique to each peer, like the instance IDs of [Object](class_object.md)s (see [Object.get_instance_id()](class_object.md)) or [RID](class_rid.md)s, will also not work in synchronization.

## Properties

| [float](class_float.md) | [delta_interval](class_multiplayersynchronizer.md) | `0.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [public_visibility](class_multiplayersynchronizer.md) | `true` |
| [SceneReplicationConfig](class_scenereplicationconfig.md) | [replication_config](class_multiplayersynchronizer.md) |  |
| [float](class_float.md) | [replication_interval](class_multiplayersynchronizer.md) | `0.0` |
| [NodePath](class_nodepath.md) | [root_path](class_multiplayersynchronizer.md) | `NodePath("..")` |
| [VisibilityUpdateMode](class_multiplayersynchronizer.md) | [visibility_update_mode](class_multiplayersynchronizer.md) | `0` |

## Methods

| \|void\| | [add_visibility_filter](class_multiplayersynchronizer.md)(filter\: [Callable](class_callable.md)) |
| --- | --- |
| [bool](class_bool.md) | [get_visibility_for](class_multiplayersynchronizer.md)(peer\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_visibility_filter](class_multiplayersynchronizer.md)(filter\: [Callable](class_callable.md)) |
| \|void\| | [set_visibility_for](class_multiplayersynchronizer.md)(peer\: [int](class_int.md), visible\: [bool](class_bool.md)) |
| \|void\| | [update_visibility](class_multiplayersynchronizer.md)(for_peer\: [int](class_int.md) = 0) |

----

## Signals

**delta_synchronized**() [🔗](class_multiplayersynchronizer.md)

Emitted when a new delta synchronization state is received by this synchronizer after the properties have been updated.

----

**synchronized**() [🔗](class_multiplayersynchronizer.md)

Emitted when a new synchronization state is received by this synchronizer after the properties have been updated.

----

**visibility_changed**(for_peer\: [int](class_int.md)) [🔗](class_multiplayersynchronizer.md)

Emitted when visibility of `for_peer` is updated. See [update_visibility()](class_multiplayersynchronizer.md).

----

## Enumerations

enum **VisibilityUpdateMode**: [🔗](class_multiplayersynchronizer.md)

[VisibilityUpdateMode](class_multiplayersynchronizer.md) **VISIBILITY_PROCESS_IDLE** = `0`

Visibility filters are updated during process frames (see [Node.NOTIFICATION_INTERNAL_PROCESS](class_node.md)).

[VisibilityUpdateMode](class_multiplayersynchronizer.md) **VISIBILITY_PROCESS_PHYSICS** = `1`

Visibility filters are updated during physics frames (see [Node.NOTIFICATION_INTERNAL_PHYSICS_PROCESS](class_node.md)).

[VisibilityUpdateMode](class_multiplayersynchronizer.md) **VISIBILITY_PROCESS_NONE** = `2`

Visibility filters are not updated automatically, and must be updated manually by calling [update_visibility()](class_multiplayersynchronizer.md).

----

## Property Descriptions

[float](class_float.md) **delta_interval** = `0.0` [🔗](class_multiplayersynchronizer.md)

- |void| **set_delta_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_delta_interval**()

Time interval between delta synchronizations. Used when the replication is set to [SceneReplicationConfig.REPLICATION_MODE_ON_CHANGE](class_scenereplicationconfig.md). If set to `0.0` (the default), delta synchronizations happen every network process frame.

----

[bool](class_bool.md) **public_visibility** = `true` [🔗](class_multiplayersynchronizer.md)

- |void| **set_visibility_public**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visibility_public**()

Whether synchronization should be visible to all peers by default. See [set_visibility_for()](class_multiplayersynchronizer.md) and [add_visibility_filter()](class_multiplayersynchronizer.md) for ways of configuring fine-grained visibility options.

----

[SceneReplicationConfig](class_scenereplicationconfig.md) **replication_config** [🔗](class_multiplayersynchronizer.md)

- |void| **set_replication_config**(value\: [SceneReplicationConfig](class_scenereplicationconfig.md))
- [SceneReplicationConfig](class_scenereplicationconfig.md) **get_replication_config**()

Resource containing which properties to synchronize.

----

[float](class_float.md) **replication_interval** = `0.0` [🔗](class_multiplayersynchronizer.md)

- |void| **set_replication_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_replication_interval**()

Time interval between synchronizations. Used when the replication is set to [SceneReplicationConfig.REPLICATION_MODE_ALWAYS](class_scenereplicationconfig.md). If set to `0.0` (the default), synchronizations happen every network process frame.

----

[NodePath](class_nodepath.md) **root_path** = `NodePath("..")` [🔗](class_multiplayersynchronizer.md)

- |void| **set_root_path**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_root_path**()

Node path that replicated properties are relative to.

If [root_path](class_multiplayersynchronizer.md) was spawned by a [MultiplayerSpawner](class_multiplayerspawner.md), the node will be also be spawned and despawned based on this synchronizer visibility options.

----

[VisibilityUpdateMode](class_multiplayersynchronizer.md) **visibility_update_mode** = `0` [🔗](class_multiplayersynchronizer.md)

- |void| **set_visibility_update_mode**(value\: [VisibilityUpdateMode](class_multiplayersynchronizer.md))
- [VisibilityUpdateMode](class_multiplayersynchronizer.md) **get_visibility_update_mode**()

Specifies when visibility filters are updated.

----

## Method Descriptions

|void| **add_visibility_filter**(filter\: [Callable](class_callable.md)) [🔗](class_multiplayersynchronizer.md)

Adds a peer visibility filter for this synchronizer.

`filter` should take a peer ID [int](class_int.md) and return a [bool](class_bool.md).

----

[bool](class_bool.md) **get_visibility_for**(peer\: [int](class_int.md)) |const| [🔗](class_multiplayersynchronizer.md)

Queries the current visibility for peer `peer`.

----

|void| **remove_visibility_filter**(filter\: [Callable](class_callable.md)) [🔗](class_multiplayersynchronizer.md)

Removes a peer visibility filter from this synchronizer.

----

|void| **set_visibility_for**(peer\: [int](class_int.md), visible\: [bool](class_bool.md)) [🔗](class_multiplayersynchronizer.md)

Sets the visibility of `peer` to `visible`. If `peer` is `0`, the value of [public_visibility](class_multiplayersynchronizer.md) will be updated instead.

----

|void| **update_visibility**(for_peer\: [int](class_int.md) = 0) [🔗](class_multiplayersynchronizer.md)

Updates the visibility of `for_peer` according to visibility filters. If `for_peer` is `0` (the default), all peers' visibilties are updated.
