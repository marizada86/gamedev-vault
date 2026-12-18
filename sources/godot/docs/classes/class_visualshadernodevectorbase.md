---
title: "VisualShaderNodeVectorBase"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevectorbase.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevectorbase.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevectorbase.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c3000e04f7c7696c9f812dac27f4a2644c2c9b27f2621d2196d57cc3d23b81ef
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVectorBase

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeFaceForward](class_visualshadernodefaceforward.md), [VisualShaderNodeVectorCompose](class_visualshadernodevectorcompose.md), [VisualShaderNodeVectorDecompose](class_visualshadernodevectordecompose.md), [VisualShaderNodeVectorDistance](class_visualshadernodevectordistance.md), [VisualShaderNodeVectorFunc](class_visualshadernodevectorfunc.md), [VisualShaderNodeVectorLen](class_visualshadernodevectorlen.md), [VisualShaderNodeVectorOp](class_visualshadernodevectorop.md), [VisualShaderNodeVectorRefract](class_visualshadernodevectorrefract.md)

A base type for the nodes that perform vector operations within the visual shader graph.

## Description

This is an abstract class. See the derived types for descriptions of the possible operations.

## Properties

| [OpType](class_visualshadernodevectorbase.md) | [op_type](class_visualshadernodevectorbase.md) | `1` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodevectorbase.md)

[OpType](class_visualshadernodevectorbase.md) **OP_TYPE_VECTOR_2D** = `0`

A 2D vector type.

[OpType](class_visualshadernodevectorbase.md) **OP_TYPE_VECTOR_3D** = `1`

A 3D vector type.

[OpType](class_visualshadernodevectorbase.md) **OP_TYPE_VECTOR_4D** = `2`

A 4D vector type.

[OpType](class_visualshadernodevectorbase.md) **OP_TYPE_MAX** = `3`

Represents the size of the [OpType](class_visualshadernodevectorbase.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodevectorbase.md) **op_type** = `1` [🔗](class_visualshadernodevectorbase.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodevectorbase.md))
- [OpType](class_visualshadernodevectorbase.md) **get_op_type**()

A vector type that this operation is performed on.
