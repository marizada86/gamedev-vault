---
title: "GodotInstance"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_godotinstance.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_godotinstance.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_godotinstance.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 50a4a1e6a6d7aff0b7b939a91ebc98a1bb4683d87a4a8c9d726461cf413a6851
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GodotInstance

**Inherits:** [Object](class_object.md)

Provides access to an embedded Godot instance.

## Description

GodotInstance represents a running Godot instance that is controlled from an outside codebase, without a perpetual main loop. It is created by the C API `libgodot_create_godot_instance`. Only one may be created per process.

## Methods

| \|void\| | [focus_in](class_godotinstance.md)() |
| --- | --- |
| \|void\| | [focus_out](class_godotinstance.md)() |
| [bool](class_bool.md) | [is_started](class_godotinstance.md)() |
| [bool](class_bool.md) | [iteration](class_godotinstance.md)() |
| \|void\| | [pause](class_godotinstance.md)() |
| \|void\| | [resume](class_godotinstance.md)() |
| [bool](class_bool.md) | [start](class_godotinstance.md)() |

----

## Method Descriptions

|void| **focus_in**() [🔗](class_godotinstance.md)

Notifies the instance that it is now in focus.

----

|void| **focus_out**() [🔗](class_godotinstance.md)

Notifies the instance that it is now not in focus.

----

[bool](class_bool.md) **is_started**() [🔗](class_godotinstance.md)

Returns `true` if this instance has been fully started.

----

[bool](class_bool.md) **iteration**() [🔗](class_godotinstance.md)

Runs a single iteration of the main loop. Returns `true` if the engine is attempting to quit.

----

|void| **pause**() [🔗](class_godotinstance.md)

Notifies the instance that it is going to be paused.

----

|void| **resume**() [🔗](class_godotinstance.md)

Notifies the instance that it is being resumed.

----

[bool](class_bool.md) **start**() [🔗](class_godotinstance.md)

Finishes this instance's startup sequence. Returns `true` on success.
