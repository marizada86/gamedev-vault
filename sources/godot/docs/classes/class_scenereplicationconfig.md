---
title: "SceneReplicationConfig"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scenereplicationconfig.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scenereplicationconfig.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scenereplicationconfig.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e934eadd27b7a38b73cb432172c94dd5e0698c9b6c7eb6a21a9687f410b6c2f2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SceneReplicationConfig

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration for properties to synchronize with a [MultiplayerSynchronizer](class_multiplayersynchronizer.md).

## Methods

| \|void\| | [add_property](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md), index\: [int](class_int.md) = -1) |
| --- | --- |
| [Array](class_array.md)\[[NodePath](class_nodepath.md)\] | [get_properties](class_scenereplicationconfig.md)() \|const\| |
| [bool](class_bool.md) | [has_property](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md)) \|const\| |
| [int](class_int.md) | [property_get_index](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md)) \|const\| |
| [ReplicationMode](class_scenereplicationconfig.md) | [property_get_replication_mode](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md)) |
| [bool](class_bool.md) | [property_get_spawn](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md)) |
| [bool](class_bool.md) | [property_get_sync](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md)) |
| [bool](class_bool.md) | [property_get_watch](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md)) |
| \|void\| | [property_set_replication_mode](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md), mode\: [ReplicationMode](class_scenereplicationconfig.md)) |
| \|void\| | [property_set_spawn](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [property_set_sync](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [property_set_watch](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [remove_property](class_scenereplicationconfig.md)(path\: [NodePath](class_nodepath.md)) |

----

## Enumerations

enum **ReplicationMode**: [🔗](class_scenereplicationconfig.md)

[ReplicationMode](class_scenereplicationconfig.md) **REPLICATION_MODE_NEVER** = `0`

Do not keep the given property synchronized.

[ReplicationMode](class_scenereplicationconfig.md) **REPLICATION_MODE_ALWAYS** = `1`

Replicate the given property on process by constantly sending updates using unreliable transfer mode.

[ReplicationMode](class_scenereplicationconfig.md) **REPLICATION_MODE_ON_CHANGE** = `2`

Replicate the given property on process by sending updates using reliable transfer mode when its value changes.

----

## Method Descriptions

|void| **add_property**(path\: [NodePath](class_nodepath.md), index\: [int](class_int.md) = -1) [🔗](class_scenereplicationconfig.md)

Adds the property identified by the given `path` to the list of the properties being synchronized, optionally passing an `index`.

**Note:** For details on restrictions and limitations on property synchronization, see [MultiplayerSynchronizer](class_multiplayersynchronizer.md).

----

[Array](class_array.md)\[[NodePath](class_nodepath.md)\] **get_properties**() |const| [🔗](class_scenereplicationconfig.md)

Returns a list of synchronized property [NodePath](class_nodepath.md)s.

----

[bool](class_bool.md) **has_property**(path\: [NodePath](class_nodepath.md)) |const| [🔗](class_scenereplicationconfig.md)

Returns `true` if the given `path` is configured for synchronization.

----

[int](class_int.md) **property_get_index**(path\: [NodePath](class_nodepath.md)) |const| [🔗](class_scenereplicationconfig.md)

Finds the index of the given `path`.

----

[ReplicationMode](class_scenereplicationconfig.md) **property_get_replication_mode**(path\: [NodePath](class_nodepath.md)) [🔗](class_scenereplicationconfig.md)

Returns the replication mode for the property identified by the given `path`.

----

[bool](class_bool.md) **property_get_spawn**(path\: [NodePath](class_nodepath.md)) [🔗](class_scenereplicationconfig.md)

Returns `true` if the property identified by the given `path` is configured to be synchronized on spawn.

----

[bool](class_bool.md) **property_get_sync**(path\: [NodePath](class_nodepath.md)) [🔗](class_scenereplicationconfig.md)

**Deprecated:** Use [property_get_replication_mode()](class_scenereplicationconfig.md) instead.

Returns `true` if the property identified by the given `path` is configured to be synchronized on process.

----

[bool](class_bool.md) **property_get_watch**(path\: [NodePath](class_nodepath.md)) [🔗](class_scenereplicationconfig.md)

**Deprecated:** Use [property_get_replication_mode()](class_scenereplicationconfig.md) instead.

Returns `true` if the property identified by the given `path` is configured to be reliably synchronized when changes are detected on process.

----

|void| **property_set_replication_mode**(path\: [NodePath](class_nodepath.md), mode\: [ReplicationMode](class_scenereplicationconfig.md)) [🔗](class_scenereplicationconfig.md)

Sets the synchronization mode for the property identified by the given `path`.

----

|void| **property_set_spawn**(path\: [NodePath](class_nodepath.md), enabled\: [bool](class_bool.md)) [🔗](class_scenereplicationconfig.md)

Sets whether the property identified by the given `path` is configured to be synchronized on spawn.

----

|void| **property_set_sync**(path\: [NodePath](class_nodepath.md), enabled\: [bool](class_bool.md)) [🔗](class_scenereplicationconfig.md)

**Deprecated:** Use [property_set_replication_mode()](class_scenereplicationconfig.md) with [REPLICATION_MODE_ALWAYS](class_scenereplicationconfig.md) instead.

Sets whether the property identified by the given `path` is configured to be synchronized on process.

----

|void| **property_set_watch**(path\: [NodePath](class_nodepath.md), enabled\: [bool](class_bool.md)) [🔗](class_scenereplicationconfig.md)

**Deprecated:** Use [property_set_replication_mode()](class_scenereplicationconfig.md) with [REPLICATION_MODE_ON_CHANGE](class_scenereplicationconfig.md) instead.

Sets whether the property identified by the given `path` is configured to be reliably synchronized when changes are detected on process.

----

|void| **remove_property**(path\: [NodePath](class_nodepath.md)) [🔗](class_scenereplicationconfig.md)

Removes the property identified by the given `path` from the configuration.
