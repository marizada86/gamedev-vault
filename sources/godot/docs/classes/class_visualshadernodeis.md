---
title: "VisualShaderNodeIs"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeis.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeis.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeis.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 773673df339b0117a57951b3051cc268c4fc7aa1f4e824133f466222e98736f9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeIs

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A boolean comparison operator to be used within the visual shader graph.

## Description

Returns the boolean result of the comparison between `INF` or `NaN` and a scalar parameter.

## Properties

| [Function](class_visualshadernodeis.md) | [function](class_visualshadernodeis.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodeis.md)

[Function](class_visualshadernodeis.md) **FUNC_IS_INF** = `0`

Comparison with `INF` (Infinity).

[Function](class_visualshadernodeis.md) **FUNC_IS_NAN** = `1`

Comparison with `NaN` (Not a Number; indicates invalid numeric results, such as division by zero).

[Function](class_visualshadernodeis.md) **FUNC_MAX** = `2`

Represents the size of the [Function](class_visualshadernodeis.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodeis.md) **function** = `0` [🔗](class_visualshadernodeis.md)

- |void| **set_function**(value\: [Function](class_visualshadernodeis.md))
- [Function](class_visualshadernodeis.md) **get_function**()

The comparison function.
