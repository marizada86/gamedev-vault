---
title: "OfflineMultiplayerPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_offlinemultiplayerpeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_offlinemultiplayerpeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_offlinemultiplayerpeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5b09c0fce5174623f8093369fe719ca4776f3c714c6c164e57f8a25821d2dd5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OfflineMultiplayerPeer

**Inherits:** [MultiplayerPeer](class_multiplayerpeer.md) **<** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [MultiplayerPeer](class_multiplayerpeer.md) which is always connected and acts as a server.

## Description

This is the default [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) for the [Node.multiplayer](class_node.md). It mimics the behavior of a server with no peers connected.

This means that the [SceneTree](class_scenetree.md) will act as the multiplayer authority by default. Calls to [MultiplayerAPI.is_server()](class_multiplayerapi.md) will return `true`, and calls to [MultiplayerAPI.get_unique_id()](class_multiplayerapi.md) will return [MultiplayerPeer.TARGET_PEER_SERVER](class_multiplayerpeer.md).
