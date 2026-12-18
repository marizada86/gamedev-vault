---
title: "OpenXRCompositionLayerQuad"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrcompositionlayerquad.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrcompositionlayerquad.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrcompositionlayerquad.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fb6106bd5e45d210f295a99d44c9a7b9f7e0cc3ba4298bf556c5099b9c0c97be
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRCompositionLayerQuad

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRCompositionLayer](class_openxrcompositionlayer.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

An OpenXR composition layer that is rendered as a quad.

## Description

An OpenXR composition layer that allows rendering a [SubViewport](class_subviewport.md) on a quad.

## Properties

| [Vector2](class_vector2.md) | [quad_size](class_openxrcompositionlayerquad.md) | `Vector2(1, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector2](class_vector2.md) **quad_size** = `Vector2(1, 1)` [🔗](class_openxrcompositionlayerquad.md)

- |void| **set_quad_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_quad_size**()

The dimensions of the quad.
