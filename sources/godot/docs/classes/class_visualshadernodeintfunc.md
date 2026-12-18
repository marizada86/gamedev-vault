---
title: "VisualShaderNodeIntFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeintfunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeintfunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeintfunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2e2a18d7339a259a731e8a4c8e8a9bef00d77338a757206c194c7bf0ba8a7370
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeIntFunc

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A scalar integer function to be used within the visual shader graph.

## Description

Accept an integer scalar (`x`) to the input port and transform it according to [function](class_visualshadernodeintfunc.md).

## Properties

| [Function](class_visualshadernodeintfunc.md) | [function](class_visualshadernodeintfunc.md) | `2` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodeintfunc.md)

[Function](class_visualshadernodeintfunc.md) **FUNC_ABS** = `0`

Returns the absolute value of the parameter. Translates to `abs(x)` in the Godot Shader Language.

[Function](class_visualshadernodeintfunc.md) **FUNC_NEGATE** = `1`

Negates the `x` using `-(x)`.

[Function](class_visualshadernodeintfunc.md) **FUNC_SIGN** = `2`

Extracts the sign of the parameter. Translates to `sign(x)` in the Godot Shader Language.

[Function](class_visualshadernodeintfunc.md) **FUNC_BITWISE_NOT** = `3`

Returns the result of bitwise `NOT` operation on the integer. Translates to `~a` in the Godot Shader Language.

[Function](class_visualshadernodeintfunc.md) **FUNC_MAX** = `4`

Represents the size of the [Function](class_visualshadernodeintfunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodeintfunc.md) **function** = `2` [🔗](class_visualshadernodeintfunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodeintfunc.md))
- [Function](class_visualshadernodeintfunc.md) **get_function**()

A function to be applied to the scalar.
