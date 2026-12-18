---
title: "VisualShaderNodeBooleanConstant"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodebooleanconstant.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodebooleanconstant.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodebooleanconstant.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 940ee99b346915fa9f013f45dba13e3c8db334cfa9735fe5bfd9974c932c2908
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeBooleanConstant

**Inherits:** [VisualShaderNodeConstant](class_visualshadernodeconstant.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A boolean constant to be used within the visual shader graph.

## Description

Has only one output port and no inputs.

Translated to `bool` in the shader language.

## Properties

| [bool](class_bool.md) | [constant](class_visualshadernodebooleanconstant.md) | `false` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **constant** = `false` [🔗](class_visualshadernodebooleanconstant.md)

- |void| **set_constant**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_constant**()

A boolean constant which represents a state of this node.
