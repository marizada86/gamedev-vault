---
title: "VisualShaderNodeUIntParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeuintparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeuintparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeuintparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a756e3b82a1aa79b4d7b1551986ea3aedaa4d0d63aee5ae08c990a84f4fd174
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeUIntParameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node for shader parameter (uniform) of type unsigned [int](class_int.md).

## Description

A [VisualShaderNodeParameter](class_visualshadernodeparameter.md) of type unsigned [int](class_int.md). Offers additional customization for range of accepted values.

## Properties

| [int](class_int.md) | [default_value](class_visualshadernodeuintparameter.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodeuintparameter.md) | `false` |

----

## Property Descriptions

[int](class_int.md) **default_value** = `0` [🔗](class_visualshadernodeuintparameter.md)

- |void| **set_default_value**(value\: [int](class_int.md))
- [int](class_int.md) **get_default_value**()

Default value of this parameter, which will be used if not set externally. [default_value_enabled](class_visualshadernodeuintparameter.md) must be enabled; defaults to `0` otherwise.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodeuintparameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

If `true`, the node will have a custom default value.
