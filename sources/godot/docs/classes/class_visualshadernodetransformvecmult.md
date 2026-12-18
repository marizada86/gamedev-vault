---
title: "VisualShaderNodeTransformVecMult"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetransformvecmult.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetransformvecmult.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetransformvecmult.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e8bb8f156f606a1b507ccd19c645e6ad12da2ccb04b7767c7b4021af3b666cea
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTransformVecMult

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Multiplies a [Transform3D](class_transform3d.md) and a [Vector3](class_vector3.md) within the visual shader graph.

## Description

A multiplication operation on a transform (4×4 matrix) and a vector, with support for different multiplication operators.

## Properties

| [Operator](class_visualshadernodetransformvecmult.md) | [operator](class_visualshadernodetransformvecmult.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Operator**: [🔗](class_visualshadernodetransformvecmult.md)

[Operator](class_visualshadernodetransformvecmult.md) **OP_AxB** = `0`

Multiplies transform `a` by the vector `b`.

[Operator](class_visualshadernodetransformvecmult.md) **OP_BxA** = `1`

Multiplies vector `b` by the transform `a`.

[Operator](class_visualshadernodetransformvecmult.md) **OP_3x3_AxB** = `2`

Multiplies transform `a` by the vector `b`, skipping the last row and column of the transform.

[Operator](class_visualshadernodetransformvecmult.md) **OP_3x3_BxA** = `3`

Multiplies vector `b` by the transform `a`, skipping the last row and column of the transform.

[Operator](class_visualshadernodetransformvecmult.md) **OP_MAX** = `4`

Represents the size of the [Operator](class_visualshadernodetransformvecmult.md) enum.

----

## Property Descriptions

[Operator](class_visualshadernodetransformvecmult.md) **operator** = `0` [🔗](class_visualshadernodetransformvecmult.md)

- |void| **set_operator**(value\: [Operator](class_visualshadernodetransformvecmult.md))
- [Operator](class_visualshadernodetransformvecmult.md) **get_operator**()

The multiplication type to be performed.
