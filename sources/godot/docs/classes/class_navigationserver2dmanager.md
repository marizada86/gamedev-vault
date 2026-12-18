---
title: "NavigationServer2DManager"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationserver2dmanager.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationserver2dmanager.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationserver2dmanager.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d3045af4b9048c3985983f1cb67c031232d3f9df09727bc1b180d63bad3e7d94
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationServer2DManager

**Inherits:** [Object](class_object.md)

A singleton for managing [NavigationServer2D](class_navigationserver2d.md) implementations.

## Description

**NavigationServer2DManager** is the API for registering [NavigationServer2D](class_navigationserver2d.md) implementations and setting the default implementation.

**Note:** It is not possible to switch servers at runtime. This class is only used on startup at the server initialization level.

## Methods

| \|void\| | [register_server](class_navigationserver2dmanager.md)(name\: [String](class_string.md), create_callback\: [Callable](class_callable.md)) |
| --- | --- |
| \|void\| | [set_default_server](class_navigationserver2dmanager.md)(name\: [String](class_string.md), priority\: [int](class_int.md)) |

----

## Method Descriptions

|void| **register_server**(name\: [String](class_string.md), create_callback\: [Callable](class_callable.md)) [🔗](class_navigationserver2dmanager.md)

Registers a [NavigationServer2D](class_navigationserver2d.md) implementation by passing a `name` and a [Callable](class_callable.md) that returns a [NavigationServer2D](class_navigationserver2d.md) object.

----

|void| **set_default_server**(name\: [String](class_string.md), priority\: [int](class_int.md)) [🔗](class_navigationserver2dmanager.md)

Sets the default [NavigationServer2D](class_navigationserver2d.md) implementation to the one identified by `name`, if `priority` is greater than the priority of the current default implementation.
