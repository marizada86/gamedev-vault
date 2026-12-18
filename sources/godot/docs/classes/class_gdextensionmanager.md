---
title: "GDExtensionManager"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gdextensionmanager.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gdextensionmanager.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gdextensionmanager.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 76d9431863b56fbbaf89f1c6487d24944820d0b7e4ff4528defe6235fac70ff3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDExtensionManager

**Inherits:** [Object](class_object.md)

Provides access to GDExtension functionality.

## Description

The GDExtensionManager loads, initializes, and keeps track of all available [GDExtension](class_gdextension.md) libraries in the project.

**Note:** Do not worry about GDExtension unless you know what you are doing.

## Tutorials

- [GDExtension overview](../engine_details/engine_api/gdextension/what_is_gdextension.md)

- [GDExtension example in C++](../tutorials/scripting/cpp/gdextension_cpp_example.md)

## Methods

| [GDExtension](class_gdextension.md) | [get_extension](class_gdextensionmanager.md)(path\: [String](class_string.md)) |
| --- | --- |
| [PackedStringArray](class_packedstringarray.md) | [get_loaded_extensions](class_gdextensionmanager.md)() \|const\| |
| [bool](class_bool.md) | [is_extension_loaded](class_gdextensionmanager.md)(path\: [String](class_string.md)) \|const\| |
| [LoadStatus](class_gdextensionmanager.md) | [load_extension](class_gdextensionmanager.md)(path\: [String](class_string.md)) |
| [LoadStatus](class_gdextensionmanager.md) | [load_extension_from_function](class_gdextensionmanager.md)(path\: [String](class_string.md), init_func\: `const GDExtensionInitializationFunction*`) |
| [LoadStatus](class_gdextensionmanager.md) | [reload_extension](class_gdextensionmanager.md)(path\: [String](class_string.md)) |
| [LoadStatus](class_gdextensionmanager.md) | [unload_extension](class_gdextensionmanager.md)(path\: [String](class_string.md)) |

----

## Signals

**extension_loaded**(extension\: [GDExtension](class_gdextension.md)) [🔗](class_gdextensionmanager.md)

Emitted after the editor has finished loading a new extension.

**Note:** This signal is only emitted in editor builds.

----

**extension_unloading**(extension\: [GDExtension](class_gdextension.md)) [🔗](class_gdextensionmanager.md)

Emitted before the editor starts unloading an extension.

**Note:** This signal is only emitted in editor builds.

----

**extensions_reloaded**() [🔗](class_gdextensionmanager.md)

Emitted after the editor has finished reloading one or more extensions.

----

## Enumerations

enum **LoadStatus**: [🔗](class_gdextensionmanager.md)

[LoadStatus](class_gdextensionmanager.md) **LOAD_STATUS_OK** = `0`

The extension has loaded successfully.

[LoadStatus](class_gdextensionmanager.md) **LOAD_STATUS_FAILED** = `1`

The extension has failed to load, possibly because it does not exist or has missing dependencies.

[LoadStatus](class_gdextensionmanager.md) **LOAD_STATUS_ALREADY_LOADED** = `2`

The extension has already been loaded.

[LoadStatus](class_gdextensionmanager.md) **LOAD_STATUS_NOT_LOADED** = `3`

The extension has not been loaded.

[LoadStatus](class_gdextensionmanager.md) **LOAD_STATUS_NEEDS_RESTART** = `4`

The extension requires the application to restart to fully load.

----

## Method Descriptions

[GDExtension](class_gdextension.md) **get_extension**(path\: [String](class_string.md)) [🔗](class_gdextensionmanager.md)

Returns the [GDExtension](class_gdextension.md) at the given file `path`, or `null` if it has not been loaded or does not exist.

----

[PackedStringArray](class_packedstringarray.md) **get_loaded_extensions**() |const| [🔗](class_gdextensionmanager.md)

Returns the file paths of all currently loaded extensions.

----

[bool](class_bool.md) **is_extension_loaded**(path\: [String](class_string.md)) |const| [🔗](class_gdextensionmanager.md)

Returns `true` if the extension at the given file `path` has already been loaded successfully. See also [get_loaded_extensions()](class_gdextensionmanager.md).

----

[LoadStatus](class_gdextensionmanager.md) **load_extension**(path\: [String](class_string.md)) [🔗](class_gdextensionmanager.md)

Loads an extension by absolute file path. The `path` needs to point to a valid [GDExtension](class_gdextension.md). Returns [LOAD_STATUS_OK](class_gdextensionmanager.md) if successful.

----

[LoadStatus](class_gdextensionmanager.md) **load_extension_from_function**(path\: [String](class_string.md), init_func\: `const GDExtensionInitializationFunction*`) [🔗](class_gdextensionmanager.md)

Loads the extension already in address space via the given path and initialization function. The `path` needs to be unique and start with `"libgodot://"`. Returns [LOAD_STATUS_OK](class_gdextensionmanager.md) if successful.

----

[LoadStatus](class_gdextensionmanager.md) **reload_extension**(path\: [String](class_string.md)) [🔗](class_gdextensionmanager.md)

Reloads the extension at the given file path. The `path` needs to point to a valid [GDExtension](class_gdextension.md), otherwise this method may return either [LOAD_STATUS_NOT_LOADED](class_gdextensionmanager.md) or [LOAD_STATUS_FAILED](class_gdextensionmanager.md).

**Note:** You can only reload extensions in the editor. In release builds, this method always fails and returns [LOAD_STATUS_FAILED](class_gdextensionmanager.md).

----

[LoadStatus](class_gdextensionmanager.md) **unload_extension**(path\: [String](class_string.md)) [🔗](class_gdextensionmanager.md)

Unloads an extension by file path. The `path` needs to point to an already loaded [GDExtension](class_gdextension.md), otherwise this method returns [LOAD_STATUS_NOT_LOADED](class_gdextensionmanager.md).
