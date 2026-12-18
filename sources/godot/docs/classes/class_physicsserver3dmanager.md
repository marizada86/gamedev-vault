---
title: "PhysicsServer3DManager"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsserver3dmanager.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsserver3dmanager.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsserver3dmanager.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c1e1598ea67fb11c6e959d8b2c18341abdd53bb25b0c3bbb4100c8ac6a365dbc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsServer3DManager

**Inherits:** [Object](class_object.md)

A singleton for managing [PhysicsServer3D](class_physicsserver3d.md) implementations.

## Description

**PhysicsServer3DManager** is the API for registering [PhysicsServer3D](class_physicsserver3d.md) implementations and for setting the default implementation.

**Note:** It is not possible to switch physics servers at runtime. This class is only used on startup at the server initialization level, by Godot itself and possibly by GDExtensions.

## Methods

| \|void\| | [register_server](class_physicsserver3dmanager.md)(name\: [String](class_string.md), create_callback\: [Callable](class_callable.md)) |
| --- | --- |
| \|void\| | [set_default_server](class_physicsserver3dmanager.md)(name\: [String](class_string.md), priority\: [int](class_int.md)) |

----

## Method Descriptions

|void| **register_server**(name\: [String](class_string.md), create_callback\: [Callable](class_callable.md)) [🔗](class_physicsserver3dmanager.md)

Register a [PhysicsServer3D](class_physicsserver3d.md) implementation by passing a `name` and a [Callable](class_callable.md) that returns a [PhysicsServer3D](class_physicsserver3d.md) object.

----

|void| **set_default_server**(name\: [String](class_string.md), priority\: [int](class_int.md)) [🔗](class_physicsserver3dmanager.md)

Set the default [PhysicsServer3D](class_physicsserver3d.md) implementation to the one identified by `name`, if `priority` is greater than the priority of the current default implementation.
