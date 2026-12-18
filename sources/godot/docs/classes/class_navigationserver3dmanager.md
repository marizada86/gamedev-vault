---
title: "NavigationServer3DManager"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationserver3dmanager.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationserver3dmanager.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationserver3dmanager.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a41fd570b09b82269b97ba3429f0f641811eebc409284f6cd0a7627b1a0896ab
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationServer3DManager

**Inherits:** [Object](class_object.md)

A singleton for managing [NavigationServer3D](class_navigationserver3d.md) implementations.

## Description

**NavigationServer3DManager** is the API for registering [NavigationServer3D](class_navigationserver3d.md) implementations and setting the default implementation.

**Note:** It is not possible to switch servers at runtime. This class is only used on startup at the server initialization level.

## Methods

| \|void\| | [register_server](class_navigationserver3dmanager.md)(name\: [String](class_string.md), create_callback\: [Callable](class_callable.md)) |
| --- | --- |
| \|void\| | [set_default_server](class_navigationserver3dmanager.md)(name\: [String](class_string.md), priority\: [int](class_int.md)) |

----

## Method Descriptions

|void| **register_server**(name\: [String](class_string.md), create_callback\: [Callable](class_callable.md)) [🔗](class_navigationserver3dmanager.md)

Registers a [NavigationServer3D](class_navigationserver3d.md) implementation by passing a `name` and a [Callable](class_callable.md) that returns a [NavigationServer3D](class_navigationserver3d.md) object.

----

|void| **set_default_server**(name\: [String](class_string.md), priority\: [int](class_int.md)) [🔗](class_navigationserver3dmanager.md)

Sets the default [NavigationServer3D](class_navigationserver3d.md) implementation to the one identified by `name`, if `priority` is greater than the priority of the current default implementation.
