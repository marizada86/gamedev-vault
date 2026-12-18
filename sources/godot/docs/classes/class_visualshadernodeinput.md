---
title: "VisualShaderNodeInput"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeinput.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeinput.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeinput.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eedbd281d90aac54355bbb9a9e8f5efe31c4e0fda3b576388ca9c3ff3d465bfa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeInput

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents the input shader parameter within the visual shader graph.

## Description

Gives access to input variables (built-ins) available for the shader. See the shading reference for the list of available built-ins for each shader type (check `Tutorials` section for link).

## Tutorials

- [Shading reference index](../tutorials/shaders/shader_reference/index.md)

## Properties

| [String](class_string.md) | [input_name](class_visualshadernodeinput.md) | `"[None]"` |
| --- | --- | --- |

## Methods

| [String](class_string.md) | [get_input_real_name](class_visualshadernodeinput.md)() \|const\| |
| --- | --- |

----

## Signals

**input_type_changed**() [🔗](class_visualshadernodeinput.md)

Emitted when input is changed via [input_name](class_visualshadernodeinput.md).

----

## Property Descriptions

[String](class_string.md) **input_name** = `"[None]"` [🔗](class_visualshadernodeinput.md)

- |void| **set_input_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_input_name**()

One of the several input constants in lower-case style like: "vertex" (`VERTEX`) or "point_size" (`POINT_SIZE`).

----

## Method Descriptions

[String](class_string.md) **get_input_real_name**() |const| [🔗](class_visualshadernodeinput.md)

Returns a translated name of the current constant in the Godot Shader Language. E.g. `"ALBEDO"` if the [input_name](class_visualshadernodeinput.md) equal to `"albedo"`.
