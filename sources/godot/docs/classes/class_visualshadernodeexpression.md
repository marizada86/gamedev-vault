---
title: "VisualShaderNodeExpression"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeexpression.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeexpression.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeexpression.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 27de8cfce88b17315676de697d511b5b575d746415d13994fdcc373f7b563410
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeExpression

**Inherits:** [VisualShaderNodeGroupBase](class_visualshadernodegroupbase.md) **<** [VisualShaderNodeResizableBase](class_visualshadernoderesizablebase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeGlobalExpression](class_visualshadernodeglobalexpression.md)

A custom visual shader graph expression written in Godot Shading Language.

## Description

Custom Godot Shading Language expression, with a custom number of input and output ports.

The provided code is directly injected into the graph's matching shader function (`vertex`, `fragment`, or `light`), so it cannot be used to declare functions, varyings, uniforms, or global constants. See [VisualShaderNodeGlobalExpression](class_visualshadernodeglobalexpression.md) for such global definitions.

## Properties

| [String](class_string.md) | [expression](class_visualshadernodeexpression.md) | `""` |
| --- | --- | --- |

----

## Property Descriptions

[String](class_string.md) **expression** = `""` [🔗](class_visualshadernodeexpression.md)

- |void| **set_expression**(value\: [String](class_string.md))
- [String](class_string.md) **get_expression**()

An expression in Godot Shading Language, which will be injected at the start of the graph's matching shader function (`vertex`, `fragment`, or `light`), and thus cannot be used to declare functions, varyings, uniforms, or global constants.
