---
title: "VisualShaderNodeParticleRandomness"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparticlerandomness.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparticlerandomness.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparticlerandomness.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aca6956f811a915609f0ae05db15f1278a95e294dc2870baa9f1c6131a14bb22
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParticleRandomness

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Visual shader node for randomizing particle values.

## Description

Randomness node will output pseudo-random values of the given type based on the specified minimum and maximum values.

## Properties

| [OpType](class_visualshadernodeparticlerandomness.md) | [op_type](class_visualshadernodeparticlerandomness.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodeparticlerandomness.md)

[OpType](class_visualshadernodeparticlerandomness.md) **OP_TYPE_SCALAR** = `0`

A floating-point scalar.

[OpType](class_visualshadernodeparticlerandomness.md) **OP_TYPE_VECTOR_2D** = `1`

A 2D vector type.

[OpType](class_visualshadernodeparticlerandomness.md) **OP_TYPE_VECTOR_3D** = `2`

A 3D vector type.

[OpType](class_visualshadernodeparticlerandomness.md) **OP_TYPE_VECTOR_4D** = `3`

A 4D vector type.

[OpType](class_visualshadernodeparticlerandomness.md) **OP_TYPE_MAX** = `4`

Represents the size of the [OpType](class_visualshadernodeparticlerandomness.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodeparticlerandomness.md) **op_type** = `0` [🔗](class_visualshadernodeparticlerandomness.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodeparticlerandomness.md))
- [OpType](class_visualshadernodeparticlerandomness.md) **get_op_type**()

A type of operands and returned value.
