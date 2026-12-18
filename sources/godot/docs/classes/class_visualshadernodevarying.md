---
title: "VisualShaderNodeVarying"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevarying.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevarying.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevarying.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9235211369fb22c80572a7d1bfb4ef8a72acaa9c88ea51193dadcd50e0c4c709
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVarying

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeVaryingGetter](class_visualshadernodevaryinggetter.md), [VisualShaderNodeVaryingSetter](class_visualshadernodevaryingsetter.md)

A visual shader node that represents a "varying" shader value.

## Description

Varying values are shader variables that can be passed between shader functions, e.g. from Vertex shader to Fragment shader.

## Properties

| [String](class_string.md) | [varying_name](class_visualshadernodevarying.md) | `"[None]"` |
| --- | --- | --- |
| [VaryingType](class_visualshader.md) | [varying_type](class_visualshadernodevarying.md) | `0` |

----

## Property Descriptions

[String](class_string.md) **varying_name** = `"[None]"` [🔗](class_visualshadernodevarying.md)

- |void| **set_varying_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_varying_name**()

Name of the variable. Must be unique.

----

[VaryingType](class_visualshader.md) **varying_type** = `0` [🔗](class_visualshadernodevarying.md)

- |void| **set_varying_type**(value\: [VaryingType](class_visualshader.md))
- [VaryingType](class_visualshader.md) **get_varying_type**()

Type of the variable. Determines where the variable can be accessed.
