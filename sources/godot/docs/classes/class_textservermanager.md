---
title: "TextServerManager"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textservermanager.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textservermanager.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textservermanager.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc658f503c6803e29602314f6bf3fc775f35bcc993385a4f781181dcef59e2cc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextServerManager

**Inherits:** [Object](class_object.md)

A singleton for managing [TextServer](class_textserver.md) implementations.

## Description

**TextServerManager** is the API backend for loading, enumerating, and switching [TextServer](class_textserver.md)s.

**Note:** Switching text server at runtime is possible, but will invalidate all fonts and text buffers. Make sure to unload all controls, fonts, and themes before doing so.

## Methods

| \|void\| | [add_interface](class_textservermanager.md)(interface\: [TextServer](class_textserver.md)) |
| --- | --- |
| [TextServer](class_textserver.md) | [find_interface](class_textservermanager.md)(name\: [String](class_string.md)) \|const\| |
| [TextServer](class_textserver.md) | [get_interface](class_textservermanager.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_interface_count](class_textservermanager.md)() \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_interfaces](class_textservermanager.md)() \|const\| |
| [TextServer](class_textserver.md) | [get_primary_interface](class_textservermanager.md)() \|const\| |
| \|void\| | [remove_interface](class_textservermanager.md)(interface\: [TextServer](class_textserver.md)) |
| \|void\| | [set_primary_interface](class_textservermanager.md)(index\: [TextServer](class_textserver.md)) |

----

## Signals

**interface_added**(interface_name\: [StringName](class_stringname.md)) [🔗](class_textservermanager.md)

Emitted when a new interface has been added.

----

**interface_removed**(interface_name\: [StringName](class_stringname.md)) [🔗](class_textservermanager.md)

Emitted when an interface is removed.

----

## Method Descriptions

|void| **add_interface**(interface\: [TextServer](class_textserver.md)) [🔗](class_textservermanager.md)

Registers a [TextServer](class_textserver.md) interface.

----

[TextServer](class_textserver.md) **find_interface**(name\: [String](class_string.md)) |const| [🔗](class_textservermanager.md)

Finds an interface by its `name`.

----

[TextServer](class_textserver.md) **get_interface**(idx\: [int](class_int.md)) |const| [🔗](class_textservermanager.md)

Returns the interface registered at a given index.

----

[int](class_int.md) **get_interface_count**() |const| [🔗](class_textservermanager.md)

Returns the number of interfaces currently registered.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_interfaces**() |const| [🔗](class_textservermanager.md)

Returns a list of available interfaces, with the index and name of each interface.

----

[TextServer](class_textserver.md) **get_primary_interface**() |const| [🔗](class_textservermanager.md)

Returns the primary [TextServer](class_textserver.md) interface currently in use.

----

|void| **remove_interface**(interface\: [TextServer](class_textserver.md)) [🔗](class_textservermanager.md)

Removes an interface. All fonts and shaped text caches should be freed before removing an interface.

----

|void| **set_primary_interface**(index\: [TextServer](class_textserver.md)) [🔗](class_textservermanager.md)

Sets the primary [TextServer](class_textserver.md) interface.
