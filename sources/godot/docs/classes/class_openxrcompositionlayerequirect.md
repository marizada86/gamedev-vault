---
title: "OpenXRCompositionLayerEquirect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrcompositionlayerequirect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrcompositionlayerequirect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrcompositionlayerequirect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd7eba747c111838da89f9b50de918ca88fffc176a4fee36f190173d1e9827a9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRCompositionLayerEquirect

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRCompositionLayer](class_openxrcompositionlayer.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

An OpenXR composition layer that is rendered as an internal slice of a sphere.

## Description

An OpenXR composition layer that allows rendering a [SubViewport](class_subviewport.md) on an internal slice of a sphere.

## Properties

| [float](class_float.md) | [central_horizontal_angle](class_openxrcompositionlayerequirect.md) | `1.5707964` |
| --- | --- | --- |
| [int](class_int.md) | [fallback_segments](class_openxrcompositionlayerequirect.md) | `10` |
| [float](class_float.md) | [lower_vertical_angle](class_openxrcompositionlayerequirect.md) | `0.7853982` |
| [float](class_float.md) | [radius](class_openxrcompositionlayerequirect.md) | `1.0` |
| [float](class_float.md) | [upper_vertical_angle](class_openxrcompositionlayerequirect.md) | `0.7853982` |

----

## Property Descriptions

[float](class_float.md) **central_horizontal_angle** = `1.5707964` [🔗](class_openxrcompositionlayerequirect.md)

- |void| **set_central_horizontal_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_central_horizontal_angle**()

The central horizontal angle of the sphere. Used to set the width.

----

[int](class_int.md) **fallback_segments** = `10` [🔗](class_openxrcompositionlayerequirect.md)

- |void| **set_fallback_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_fallback_segments**()

The number of segments to use in the fallback mesh.

----

[float](class_float.md) **lower_vertical_angle** = `0.7853982` [🔗](class_openxrcompositionlayerequirect.md)

- |void| **set_lower_vertical_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_lower_vertical_angle**()

The lower vertical angle of the sphere. Used (together with [upper_vertical_angle](class_openxrcompositionlayerequirect.md)) to set the height.

----

[float](class_float.md) **radius** = `1.0` [🔗](class_openxrcompositionlayerequirect.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The radius of the sphere.

----

[float](class_float.md) **upper_vertical_angle** = `0.7853982` [🔗](class_openxrcompositionlayerequirect.md)

- |void| **set_upper_vertical_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_upper_vertical_angle**()

The upper vertical angle of the sphere. Used (together with [lower_vertical_angle](class_openxrcompositionlayerequirect.md)) to set the height.
