---
title: "VisualShaderNodeParameterRef"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeparameterref.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeparameterref.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeparameterref.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 99694591393bb433e41f0f19a11677ef5b61234e87a3fe6b3c38df98a2a1663d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeParameterRef

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A reference to an existing [VisualShaderNodeParameter](class_visualshadernodeparameter.md).

## Description

Creating a reference to a [VisualShaderNodeParameter](class_visualshadernodeparameter.md) allows you to reuse this parameter in different shaders or shader stages easily.

## Properties

| [String](class_string.md) | [parameter_name](class_visualshadernodeparameterref.md) | `"[None]"` |
| --- | --- | --- |

----

## Property Descriptions

[String](class_string.md) **parameter_name** = `"[None]"` [🔗](class_visualshadernodeparameterref.md)

- |void| **set_parameter_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_parameter_name**()

The name of the parameter which this reference points to.
