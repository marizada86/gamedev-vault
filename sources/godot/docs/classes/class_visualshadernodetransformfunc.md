---
title: "VisualShaderNodeTransformFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetransformfunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetransformfunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetransformfunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 377bef29f66219c0557ae13a4457023e354835332f8859bb8f78b17dba0b9d77
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTransformFunc

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Computes a [Transform3D](class_transform3d.md) function within the visual shader graph.

## Description

Computes an inverse or transpose function on the provided [Transform3D](class_transform3d.md).

## Properties

| [Function](class_visualshadernodetransformfunc.md) | [function](class_visualshadernodetransformfunc.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodetransformfunc.md)

[Function](class_visualshadernodetransformfunc.md) **FUNC_INVERSE** = `0`

Perform the inverse operation on the [Transform3D](class_transform3d.md) matrix.

[Function](class_visualshadernodetransformfunc.md) **FUNC_TRANSPOSE** = `1`

Perform the transpose operation on the [Transform3D](class_transform3d.md) matrix.

[Function](class_visualshadernodetransformfunc.md) **FUNC_MAX** = `2`

Represents the size of the [Function](class_visualshadernodetransformfunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodetransformfunc.md) **function** = `0` [🔗](class_visualshadernodetransformfunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodetransformfunc.md))
- [Function](class_visualshadernodetransformfunc.md) **get_function**()

The function to be computed.
