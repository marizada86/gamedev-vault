---
title: "VisualShaderNodeCompare"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecompare.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecompare.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecompare.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 612ed319b157187620e63281626c55bb7f51c4dfbd47e5b7bc4caf01d8f21e53
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeCompare

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A comparison function for common types within the visual shader graph.

## Description

Compares `a` and `b` of [type](class_visualshadernodecompare.md) by [function](class_visualshadernodecompare.md). Returns a boolean scalar. Translates to `if` instruction in shader code.

## Properties

| [Condition](class_visualshadernodecompare.md) | [condition](class_visualshadernodecompare.md) | `0` |
| --- | --- | --- |
| [Function](class_visualshadernodecompare.md) | [function](class_visualshadernodecompare.md) | `0` |
| [ComparisonType](class_visualshadernodecompare.md) | [type](class_visualshadernodecompare.md) | `0` |

----

## Enumerations

enum **ComparisonType**: [🔗](class_visualshadernodecompare.md)

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_SCALAR** = `0`

A floating-point scalar.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_SCALAR_INT** = `1`

An integer scalar.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_SCALAR_UINT** = `2`

An unsigned integer scalar.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_VECTOR_2D** = `3`

A 2D vector type.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_VECTOR_3D** = `4`

A 3D vector type.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_VECTOR_4D** = `5`

A 4D vector type.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_BOOLEAN** = `6`

A boolean type.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_TRANSFORM** = `7`

A transform (`mat4`) type.

[ComparisonType](class_visualshadernodecompare.md) **CTYPE_MAX** = `8`

Represents the size of the [ComparisonType](class_visualshadernodecompare.md) enum.

----

enum **Function**: [🔗](class_visualshadernodecompare.md)

[Function](class_visualshadernodecompare.md) **FUNC_EQUAL** = `0`

Comparison for equality (`a == b`).

[Function](class_visualshadernodecompare.md) **FUNC_NOT_EQUAL** = `1`

Comparison for inequality (`a != b`).

[Function](class_visualshadernodecompare.md) **FUNC_GREATER_THAN** = `2`

Comparison for greater than (`a > b`). Cannot be used if [type](class_visualshadernodecompare.md) set to [CTYPE_BOOLEAN](class_visualshadernodecompare.md) or [CTYPE_TRANSFORM](class_visualshadernodecompare.md).

[Function](class_visualshadernodecompare.md) **FUNC_GREATER_THAN_EQUAL** = `3`

Comparison for greater than or equal (`a >= b`). Cannot be used if [type](class_visualshadernodecompare.md) set to [CTYPE_BOOLEAN](class_visualshadernodecompare.md) or [CTYPE_TRANSFORM](class_visualshadernodecompare.md).

[Function](class_visualshadernodecompare.md) **FUNC_LESS_THAN** = `4`

Comparison for less than (`a < b`). Cannot be used if [type](class_visualshadernodecompare.md) set to [CTYPE_BOOLEAN](class_visualshadernodecompare.md) or [CTYPE_TRANSFORM](class_visualshadernodecompare.md).

[Function](class_visualshadernodecompare.md) **FUNC_LESS_THAN_EQUAL** = `5`

Comparison for less than or equal (`a <= b`). Cannot be used if [type](class_visualshadernodecompare.md) set to [CTYPE_BOOLEAN](class_visualshadernodecompare.md) or [CTYPE_TRANSFORM](class_visualshadernodecompare.md).

[Function](class_visualshadernodecompare.md) **FUNC_MAX** = `6`

Represents the size of the [Function](class_visualshadernodecompare.md) enum.

----

enum **Condition**: [🔗](class_visualshadernodecompare.md)

[Condition](class_visualshadernodecompare.md) **COND_ALL** = `0`

The result will be `true` if all components in the vector satisfy the comparison condition.

[Condition](class_visualshadernodecompare.md) **COND_ANY** = `1`

The result will be `true` if any component in the vector satisfies the comparison condition.

[Condition](class_visualshadernodecompare.md) **COND_MAX** = `2`

Represents the size of the [Condition](class_visualshadernodecompare.md) enum.

----

## Property Descriptions

[Condition](class_visualshadernodecompare.md) **condition** = `0` [🔗](class_visualshadernodecompare.md)

- |void| **set_condition**(value\: [Condition](class_visualshadernodecompare.md))
- [Condition](class_visualshadernodecompare.md) **get_condition**()

Extra condition which is applied if [type](class_visualshadernodecompare.md) is set to [CTYPE_VECTOR_3D](class_visualshadernodecompare.md).

----

[Function](class_visualshadernodecompare.md) **function** = `0` [🔗](class_visualshadernodecompare.md)

- |void| **set_function**(value\: [Function](class_visualshadernodecompare.md))
- [Function](class_visualshadernodecompare.md) **get_function**()

A comparison function.

----

[ComparisonType](class_visualshadernodecompare.md) **type** = `0` [🔗](class_visualshadernodecompare.md)

- |void| **set_comparison_type**(value\: [ComparisonType](class_visualshadernodecompare.md))
- [ComparisonType](class_visualshadernodecompare.md) **get_comparison_type**()

The type to be used in the comparison.
