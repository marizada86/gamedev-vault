---
title: "GDExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gdextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gdextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gdextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 01e9866ff59f60c3a9fe1c1b7b9821a41e74962917cbbaf51d415f0c7d727a16
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDExtension

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A native library for GDExtension.

## Description

The **GDExtension** resource type represents a [shared library](https://en.wikipedia.org/wiki/Shared_library) which can expand the functionality of the engine. The [GDExtensionManager](class_gdextensionmanager.md) singleton is responsible for loading, reloading, and unloading **GDExtension** resources.

**Note:** GDExtension itself is not a scripting language and has no relation to [GDScript](class_gdscript.md) resources.

## Tutorials

- [GDExtension overview](../engine_details/engine_api/gdextension/what_is_gdextension.md)

- [GDExtension example in C++](../tutorials/scripting/cpp/gdextension_cpp_example.md)

## Methods

| [InitializationLevel](class_gdextension.md) | [get_minimum_library_initialization_level](class_gdextension.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_library_open](class_gdextension.md)() \|const\| |

----

## Enumerations

enum **InitializationLevel**: [🔗](class_gdextension.md)

[InitializationLevel](class_gdextension.md) **INITIALIZATION_LEVEL_CORE** = `0`

The library is initialized at the same time as the core features of the engine.

[InitializationLevel](class_gdextension.md) **INITIALIZATION_LEVEL_SERVERS** = `1`

The library is initialized at the same time as the engine's servers (such as [RenderingServer](class_renderingserver.md) or [PhysicsServer3D](class_physicsserver3d.md)).

[InitializationLevel](class_gdextension.md) **INITIALIZATION_LEVEL_SCENE** = `2`

The library is initialized at the same time as the engine's scene-related classes.

[InitializationLevel](class_gdextension.md) **INITIALIZATION_LEVEL_EDITOR** = `3`

The library is initialized at the same time as the engine's editor classes. Only happens when loading the GDExtension in the editor.

----

## Method Descriptions

[InitializationLevel](class_gdextension.md) **get_minimum_library_initialization_level**() |const| [🔗](class_gdextension.md)

Returns the lowest level required for this extension to be properly initialized (see the [InitializationLevel](class_gdextension.md) enum).

----

[bool](class_bool.md) **is_library_open**() |const| [🔗](class_gdextension.md)

Returns `true` if this extension's library has been opened.
