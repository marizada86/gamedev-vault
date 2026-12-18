---
title: "VisualShaderNodeGroup"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodegroup.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodegroup.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodegroup.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b478450996a84b35228cd39024904468598c6970c801491f5846ba7f5b6c0104
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeGroup

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node that instances a [VisualShaderGroup](class_visualshadergroup.md).

## Description

Represents a [VisualShaderGroup](class_visualshadergroup.md) inside a [VisualShader](class_visualshader.md) or another [VisualShaderGroup](class_visualshadergroup.md). Its input and output ports are defined by the assigned [group](class_visualshadernodegroup.md) resource.

If the group contains nodes incompatible with the current shader context, the outputs will use default values and a warning will be shown.

## Properties

| [VisualShaderGroup](class_visualshadergroup.md) | [group](class_visualshadernodegroup.md) |
| --- | --- |

----

## Property Descriptions

[VisualShaderGroup](class_visualshadergroup.md) **group** [🔗](class_visualshadernodegroup.md)

- |void| **set_group**(value\: [VisualShaderGroup](class_visualshadergroup.md))
- [VisualShaderGroup](class_visualshadergroup.md) **get_group**()

The [VisualShaderGroup](class_visualshadergroup.md) resource instanced by this node.
