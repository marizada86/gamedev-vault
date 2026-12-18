---
title: "MultiplayerAPIExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multiplayerapiextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multiplayerapiextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multiplayerapiextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 456df170f52d8884834e074f06d922839cb4351a51e658fffbd9b54b5675ffa1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiplayerAPIExtension

**Inherits:** [MultiplayerAPI](class_multiplayerapi.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base class used for extending the [MultiplayerAPI](class_multiplayerapi.md).

## Description

This class can be used to extend or replace the default [MultiplayerAPI](class_multiplayerapi.md) implementation via script or extensions.

The following example extend the default implementation ([SceneMultiplayer](class_scenemultiplayer.md)) by logging every RPC being made, and every object being configured for replication.

```gdscript
extends MultiplayerAPIExtension
class_name LogMultiplayer

# We want to extend the default SceneMultiplayer.
var base_multiplayer = SceneMultiplayer.new()

func _init():
    # Just passthrough base signals (copied to var to avoid cyclic reference)
    var cts = connected_to_server
    var cf = connection_failed
    var sd = server_disconnected
    var pc = peer_connected
    var pd = peer_disconnected
    base_multiplayer.connected_to_server.connect(func(): cts.emit())
    base_multiplayer.connection_failed.connect(func(): cf.emit())
    base_multiplayer.server_disconnected.connect(func(): sd.emit())
    base_multiplayer.peer_connected.connect(func(id): pc.emit(id))
    base_multiplayer.peer_disconnected.connect(func(id): pd.emit(id))

func _poll():
    return base_multiplayer.poll()

# Log RPC being made and forward it to the default multiplayer.
func _rpc(peer: int, object: Object, method: StringName, args: Array) -> Error:
    print("Got RPC for %d: %s::%s(%s)" % [peer, object, method, args])
    return base_multiplayer.rpc(peer, object, method, args)

# Log configuration add. E.g. root path (nullptr, NodePath), replication (Node, Spawner|Synchronizer), custom.
func _object_configuration_add(object, config: Variant) -> Error:
    if config is MultiplayerSynchronizer:
        print("Adding synchronization configuration for %s. Synchronizer: %s" % [object, config])
    elif config is MultiplayerSpawner:
        print("Adding node %s to the spawn list. Spawner: %s" % [object, config])
    return base_multiplayer.object_configuration_add(object, config)

# Log configuration remove. E.g. root path (nullptr, NodePath), replication (Node, Spawner|Synchronizer), custom.
func _object_configuration_remove(object, config: Variant) -> Error:
    if config is MultiplayerSynchronizer:
        print("Removing synchronization configuration for %s. Synchronizer: %s" % [object, config])
    elif config is MultiplayerSpawner:
        print("Removing node %s from the spawn list. Spawner: %s" % [object, config])
    return base_multiplayer.object_configuration_remove(object, config)

# These can be optional, but in our case we want to extend SceneMultiplayer, so forward everything.
func _set_multiplayer_peer(p_peer: MultiplayerPeer):
    base_multiplayer.multiplayer_peer = p_peer

func _get_multiplayer_peer() -> MultiplayerPeer:
    return base_multiplayer.multiplayer_peer

func _get_unique_id() -> int:
    return base_multiplayer.get_unique_id()

func _get_remote_sender_id() -> int:
    return base_multiplayer.get_remote_sender_id()

func _get_peer_ids() -> PackedInt32Array:
    return base_multiplayer.get_peers()
```

Then in your main scene or in an autoload call [SceneTree.set_multiplayer()](class_scenetree.md) to start using your custom [MultiplayerAPI](class_multiplayerapi.md):

```gdscript
# autoload.gd
func _enter_tree():
    # Sets our custom multiplayer as the main one in SceneTree.
    get_tree().set_multiplayer(LogMultiplayer.new())
```

Native extensions can alternatively use the [MultiplayerAPI.set_default_interface()](class_multiplayerapi.md) method during initialization to configure themselves as the default implementation.

## Methods

| [MultiplayerPeer](class_multiplayerpeer.md) | [_get_multiplayer_peer](class_multiplayerapiextension.md)() \|virtual\| |
| --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [_get_peer_ids](class_multiplayerapiextension.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_remote_sender_id](class_multiplayerapiextension.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_unique_id](class_multiplayerapiextension.md)() \|virtual\| \|const\| |
| [Error](class_@globalscope.md) | [_object_configuration_add](class_multiplayerapiextension.md)(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_object_configuration_remove](class_multiplayerapiextension.md)(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_poll](class_multiplayerapiextension.md)() \|virtual\| |
| [Error](class_@globalscope.md) | [_rpc](class_multiplayerapiextension.md)(peer\: [int](class_int.md), object\: [Object](class_object.md), method\: [StringName](class_stringname.md), args\: [Array](class_array.md)) \|virtual\| |
| \|void\| | [_set_multiplayer_peer](class_multiplayerapiextension.md)(multiplayer_peer\: [MultiplayerPeer](class_multiplayerpeer.md)) \|virtual\| |

----

## Method Descriptions

[MultiplayerPeer](class_multiplayerpeer.md) **_get_multiplayer_peer**() |virtual| [🔗](class_multiplayerapiextension.md)

Called when the [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) is retrieved.

----

[PackedInt32Array](class_packedint32array.md) **_get_peer_ids**() |virtual| |const| [🔗](class_multiplayerapiextension.md)

Callback for [MultiplayerAPI.get_peers()](class_multiplayerapi.md).

----

[int](class_int.md) **_get_remote_sender_id**() |virtual| |const| [🔗](class_multiplayerapiextension.md)

Callback for [MultiplayerAPI.get_remote_sender_id()](class_multiplayerapi.md).

----

[int](class_int.md) **_get_unique_id**() |virtual| |const| [🔗](class_multiplayerapiextension.md)

Callback for [MultiplayerAPI.get_unique_id()](class_multiplayerapi.md).

----

[Error](class_@globalscope.md) **_object_configuration_add**(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) |virtual| [🔗](class_multiplayerapiextension.md)

Callback for [MultiplayerAPI.object_configuration_add()](class_multiplayerapi.md).

----

[Error](class_@globalscope.md) **_object_configuration_remove**(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) |virtual| [🔗](class_multiplayerapiextension.md)

Callback for [MultiplayerAPI.object_configuration_remove()](class_multiplayerapi.md).

----

[Error](class_@globalscope.md) **_poll**() |virtual| [🔗](class_multiplayerapiextension.md)

Callback for [MultiplayerAPI.poll()](class_multiplayerapi.md).

----

[Error](class_@globalscope.md) **_rpc**(peer\: [int](class_int.md), object\: [Object](class_object.md), method\: [StringName](class_stringname.md), args\: [Array](class_array.md)) |virtual| [🔗](class_multiplayerapiextension.md)

Callback for [MultiplayerAPI.rpc()](class_multiplayerapi.md).

----

|void| **_set_multiplayer_peer**(multiplayer_peer\: [MultiplayerPeer](class_multiplayerpeer.md)) |virtual| [🔗](class_multiplayerapiextension.md)

Called when the [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) is set.
