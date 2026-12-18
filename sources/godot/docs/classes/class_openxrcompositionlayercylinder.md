---
title: "OpenXRCompositionLayerCylinder"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrcompositionlayercylinder.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrcompositionlayercylinder.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrcompositionlayercylinder.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 45d5f7775d7d666423c0ca190fc7f4e14fd6d32e77a11fd3d749feeabba24333
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRCompositionLayerCylinder

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRCompositionLayer](class_openxrcompositionlayer.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

An OpenXR composition layer that is rendered as an internal slice of a cylinder.

## Description

An OpenXR composition layer that allows rendering a [SubViewport](class_subviewport.md) on an internal slice of a cylinder.

## Properties

| [float](class_float.md) | [aspect_ratio](class_openxrcompositionlayercylinder.md) | `1.0` |
| --- | --- | --- |
| [float](class_float.md) | [central_angle](class_openxrcompositionlayercylinder.md) | `1.5707964` |
| [int](class_int.md) | [fallback_segments](class_openxrcompositionlayercylinder.md) | `10` |
| [float](class_float.md) | [radius](class_openxrcompositionlayercylinder.md) | `1.0` |

----

## Property Descriptions

[float](class_float.md) **aspect_ratio** = `1.0` [🔗](class_openxrcompositionlayercylinder.md)

- |void| **set_aspect_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_aspect_ratio**()

The aspect ratio of the slice. Used to set the height relative to the width.

----

[float](class_float.md) **central_angle** = `1.5707964` [🔗](class_openxrcompositionlayercylinder.md)

- |void| **set_central_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_central_angle**()

The central angle of the cylinder. Used to set the width.

----

[int](class_int.md) **fallback_segments** = `10` [🔗](class_openxrcompositionlayercylinder.md)

- |void| **set_fallback_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_fallback_segments**()

The number of segments to use in the fallback mesh.

----

[float](class_float.md) **radius** = `1.0` [🔗](class_openxrcompositionlayercylinder.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The radius of the cylinder.
