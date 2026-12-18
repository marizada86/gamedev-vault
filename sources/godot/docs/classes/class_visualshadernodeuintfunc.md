---
title: "VisualShaderNodeUIntFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeuintfunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeuintfunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeuintfunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8a27ec39d5d32263f5a7e47b52625d6315e09012cc27f1503b5827ee1d5ab6bf
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeUIntFunc

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An unsigned scalar integer function to be used within the visual shader graph.

## Description

Accept an unsigned integer scalar (`x`) to the input port and transform it according to [function](class_visualshadernodeuintfunc.md).

## Properties

| [Function](class_visualshadernodeuintfunc.md) | [function](class_visualshadernodeuintfunc.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodeuintfunc.md)

[Function](class_visualshadernodeuintfunc.md) **FUNC_NEGATE** = `0`

Negates the `x` using `-(x)`.

[Function](class_visualshadernodeuintfunc.md) **FUNC_BITWISE_NOT** = `1`

Returns the result of bitwise `NOT` operation on the integer. Translates to `~a` in the Godot Shader Language.

[Function](class_visualshadernodeuintfunc.md) **FUNC_MAX** = `2`

Represents the size of the [Function](class_visualshadernodeuintfunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodeuintfunc.md) **function** = `0` [🔗](class_visualshadernodeuintfunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodeuintfunc.md))
- [Function](class_visualshadernodeuintfunc.md) **get_function**()

A function to be applied to the scalar.
