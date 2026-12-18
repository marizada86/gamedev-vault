---
title: "VisualShaderNodeTransformOp"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetransformop.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetransformop.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetransformop.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a65c6584ef17b77e6faa581cacb3ced8f61aacd99d4aa750ebf8d9793f890a2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTransformOp

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Transform3D](class_transform3d.md) operator to be used within the visual shader graph.

## Description

Applies [operator](class_visualshadernodetransformop.md) to two transform (4×4 matrices) inputs.

## Properties

| [Operator](class_visualshadernodetransformop.md) | [operator](class_visualshadernodetransformop.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Operator**: [🔗](class_visualshadernodetransformop.md)

[Operator](class_visualshadernodetransformop.md) **OP_AxB** = `0`

Multiplies transform `a` by the transform `b`.

[Operator](class_visualshadernodetransformop.md) **OP_BxA** = `1`

Multiplies transform `b` by the transform `a`.

[Operator](class_visualshadernodetransformop.md) **OP_AxB_COMP** = `2`

Performs a component-wise multiplication of transform `a` by the transform `b`.

[Operator](class_visualshadernodetransformop.md) **OP_BxA_COMP** = `3`

Performs a component-wise multiplication of transform `b` by the transform `a`.

[Operator](class_visualshadernodetransformop.md) **OP_ADD** = `4`

Adds two transforms.

[Operator](class_visualshadernodetransformop.md) **OP_A_MINUS_B** = `5`

Subtracts the transform `a` from the transform `b`.

[Operator](class_visualshadernodetransformop.md) **OP_B_MINUS_A** = `6`

Subtracts the transform `b` from the transform `a`.

[Operator](class_visualshadernodetransformop.md) **OP_A_DIV_B** = `7`

Divides the transform `a` by the transform `b`.

[Operator](class_visualshadernodetransformop.md) **OP_B_DIV_A** = `8`

Divides the transform `b` by the transform `a`.

[Operator](class_visualshadernodetransformop.md) **OP_MAX** = `9`

Represents the size of the [Operator](class_visualshadernodetransformop.md) enum.

----

## Property Descriptions

[Operator](class_visualshadernodetransformop.md) **operator** = `0` [🔗](class_visualshadernodetransformop.md)

- |void| **set_operator**(value\: [Operator](class_visualshadernodetransformop.md))
- [Operator](class_visualshadernodetransformop.md) **get_operator**()

The type of the operation to be performed on the transforms.
