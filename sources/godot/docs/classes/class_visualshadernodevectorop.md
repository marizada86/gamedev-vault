---
title: "VisualShaderNodeVectorOp"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevectorop.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevectorop.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevectorop.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4cb4d5c48e47cc10ab545d1d7168d2cae95e55587d9b707e5605712c58239828
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVectorOp

**Inherits:** [VisualShaderNodeVectorBase](class_visualshadernodevectorbase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A vector operator to be used within the visual shader graph.

## Description

A visual shader node for use of vector operators. Operates on vector `a` and vector `b`.

## Properties

| [Operator](class_visualshadernodevectorop.md) | [operator](class_visualshadernodevectorop.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Operator**: [🔗](class_visualshadernodevectorop.md)

[Operator](class_visualshadernodevectorop.md) **OP_ADD** = `0`

Adds two vectors.

[Operator](class_visualshadernodevectorop.md) **OP_SUB** = `1`

Subtracts a vector from a vector.

[Operator](class_visualshadernodevectorop.md) **OP_MUL** = `2`

Multiplies two vectors.

[Operator](class_visualshadernodevectorop.md) **OP_DIV** = `3`

Divides vector by vector.

[Operator](class_visualshadernodevectorop.md) **OP_MOD** = `4`

Returns the remainder of the two vectors.

[Operator](class_visualshadernodevectorop.md) **OP_POW** = `5`

Returns the value of the first parameter raised to the power of the second, for each component of the vectors.

[Operator](class_visualshadernodevectorop.md) **OP_MAX** = `6`

Returns the greater of two values, for each component of the vectors.

[Operator](class_visualshadernodevectorop.md) **OP_MIN** = `7`

Returns the lesser of two values, for each component of the vectors.

[Operator](class_visualshadernodevectorop.md) **OP_CROSS** = `8`

Calculates the cross product of two vectors.

[Operator](class_visualshadernodevectorop.md) **OP_ATAN2** = `9`

Returns the arc-tangent of the parameters.

[Operator](class_visualshadernodevectorop.md) **OP_REFLECT** = `10`

Returns the vector that points in the direction of reflection. `a` is incident vector and `b` is the normal vector.

[Operator](class_visualshadernodevectorop.md) **OP_STEP** = `11`

Vector step operator. Returns `0.0` if `a` is smaller than `b` and `1.0` otherwise.

[Operator](class_visualshadernodevectorop.md) **OP_ENUM_SIZE** = `12`

Represents the size of the [Operator](class_visualshadernodevectorop.md) enum.

----

## Property Descriptions

[Operator](class_visualshadernodevectorop.md) **operator** = `0` [🔗](class_visualshadernodevectorop.md)

- |void| **set_operator**(value\: [Operator](class_visualshadernodevectorop.md))
- [Operator](class_visualshadernodevectorop.md) **get_operator**()

The operator to be used.
