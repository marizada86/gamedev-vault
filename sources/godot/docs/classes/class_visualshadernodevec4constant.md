---
title: "VisualShaderNodeVec4Constant"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevec4constant.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevec4constant.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevec4constant.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 34c96939ce48cad36d923ee645e663ea9fd3264d4d35103134e4ba6e1c476e21
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVec4Constant

**Inherits:** [VisualShaderNodeConstant](class_visualshadernodeconstant.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 4D vector constant to be used within the visual shader graph.

## Description

A constant 4D vector, which can be used as an input node.

## Properties

| [Quaternion](class_quaternion.md) | [constant](class_visualshadernodevec4constant.md) | `Quaternion(0, 0, 0, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Quaternion](class_quaternion.md) **constant** = `Quaternion(0, 0, 0, 1)` [🔗](class_visualshadernodevec4constant.md)

- |void| **set_constant**(value\: [Quaternion](class_quaternion.md))
- [Quaternion](class_quaternion.md) **get_constant**()

A 4D vector (represented as a [Quaternion](class_quaternion.md)) constant which represents the state of this node.
