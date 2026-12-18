---
title: "CenterContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_centercontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_centercontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_centercontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 62e4b648a6b107df826c7018e5e86ac245a4858a5896617509760a83d49dad14
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CenterContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A container that keeps child controls in its center.

## Description

**CenterContainer** is a container that keeps all of its child controls in its center at their minimum size.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [bool](class_bool.md) | [use_top_left](class_centercontainer.md) | `false` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **use_top_left** = `false` [🔗](class_centercontainer.md)

- |void| **set_use_top_left**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_top_left**()

If `true`, centers children relative to the **CenterContainer**'s top left corner.
