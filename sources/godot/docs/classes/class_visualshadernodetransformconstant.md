---
title: "VisualShaderNodeTransformConstant"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetransformconstant.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetransformconstant.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetransformconstant.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 60c5e74b7dd1ae7515c82b123d60a79846b9682b24c60f5f1c1846726f1e397b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTransformConstant

**Inherits:** [VisualShaderNodeConstant](class_visualshadernodeconstant.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Transform3D](class_transform3d.md) constant for use within the visual shader graph.

## Description

A constant [Transform3D](class_transform3d.md), which can be used as an input node.

## Properties

| [Transform3D](class_transform3d.md) | [constant](class_visualshadernodetransformconstant.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| --- | --- | --- |

----

## Property Descriptions

[Transform3D](class_transform3d.md) **constant** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_visualshadernodetransformconstant.md)

- |void| **set_constant**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_constant**()

A [Transform3D](class_transform3d.md) constant which represents the state of this node.
