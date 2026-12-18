---
title: "Godot's architecture overview"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: engine_details/architecture/godot_architecture_diagram.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/engine_details/architecture/godot_architecture_diagram.rst
vault_page_url: https://docs.godotengine.org/en/latest/engine_details/architecture/godot_architecture_diagram.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f745f3c391ebf5e57fd2698bba3c1a838ba7e9e0548b1c118543d1871fdfe1dd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Godot's architecture overview

The following diagram describes the most important aspects of Godot's architecture.
It's not designed to be exhaustive, with the purpose of just giving a high-level overview of
the main components and their relationships to each other.

*[image not included: Diagram of Godot's Architecture; divided into three layers (from top to bottom: Scene layer, Server layer, and Drivers & Platform interface layer), with Core and Main separated on the right side since they interact with all layers.]*

## Scene Layer

The Scene layer is the highest level of Godot's architecture, providing the scene system, which is the main way to build and structure your applications or games.
See [SceneTree](../../classes/class_scenetree.md) / [Using SceneTree](../../tutorials/scripting/scene_tree.md) and [Node](../../classes/class_node.md) for more information.

Corresponding source code: [/scene/*](https://github.com/godotengine/godot/tree/master/scene)

## Server Layer

Server components implement most of Godot's subsystems (rendering, audio, physics, etc.). They are singleton objects initialized at engine startup.

[Why does Godot use servers and RIDs?](https://godotengine.org/article/why-does-godot-use-servers-and-rids)

Corresponding source code: [/servers/*](https://github.com/godotengine/godot/tree/master/servers)

## Drivers / Platform Interface

This layer abstracts low-level platform-specific details, containing drivers for graphics APIs, audio backends and operating system interfaces
(all platform-specific [Description](../../classes/class_os.md) and [DisplayServer](../../classes/class_displayserver.md) implementations).

Corresponding source code: [/drivers/*](https://github.com/godotengine/godot/tree/master/drivers) and [/platform/*](https://github.com/godotengine/godot/tree/master/platform)

## Core

The Engine's core contains essential functionality and data structures used throughout the engine,
like [Object](../../classes/class_object.md) and [ClassDB](../../classes/class_classdb.md), [memory management](core_types.md), [containers](core_types.md), file I/O, [Variant](variant_class.md), and [other utilities](common_engine_methods_and_macros.md).

Corresponding source code: [/core/*](https://github.com/godotengine/godot/tree/master/core)

## Main

The Main component is responsible for initializing and managing the engine lifecycle, including startup, shutdown, and the main loop. See [MainLoop](../../classes/class_mainloop.md) for more details.

Corresponding source code: [/main/*](https://github.com/godotengine/godot/tree/master/main)
