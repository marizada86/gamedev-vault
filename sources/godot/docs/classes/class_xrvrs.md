---
title: "XRVRS"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrvrs.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrvrs.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrvrs.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5592ce1a56ee3a86eaef561b619453760dd43bf69c2b2656f4e7b7912d1c374b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRVRS

**Inherits:** [Object](class_object.md)

Helper class for XR interfaces that generates VRS images.

## Description

This class is used by various XR interfaces to generate VRS textures that can be used to speed up rendering.

## Properties

| [float](class_float.md) | [vrs_min_radius](class_xrvrs.md) | `20.0` |
| --- | --- | --- |
| [Rect2i](class_rect2i.md) | [vrs_render_region](class_xrvrs.md) | `Rect2i(0, 0, 0, 0)` |
| [float](class_float.md) | [vrs_strength](class_xrvrs.md) | `1.0` |

## Methods

| [RID](class_rid.md) | [make_vrs_texture](class_xrvrs.md)(target_size\: [Vector2](class_vector2.md), eye_foci\: [PackedVector2Array](class_packedvector2array.md)) |
| --- | --- |

----

## Property Descriptions

[float](class_float.md) **vrs_min_radius** = `20.0` [🔗](class_xrvrs.md)

- |void| **set_vrs_min_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_vrs_min_radius**()

The minimum radius around the focal point where full quality is guaranteed if VRS is used as a percentage of screen size.

----

[Rect2i](class_rect2i.md) **vrs_render_region** = `Rect2i(0, 0, 0, 0)` [🔗](class_xrvrs.md)

- |void| **set_vrs_render_region**(value\: [Rect2i](class_rect2i.md))
- [Rect2i](class_rect2i.md) **get_vrs_render_region**()

The render region that the VRS texture will be scaled to when generated.

----

[float](class_float.md) **vrs_strength** = `1.0` [🔗](class_xrvrs.md)

- |void| **set_vrs_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_vrs_strength**()

The strength used to calculate the VRS density map. The greater this value, the more noticeable VRS is.

----

## Method Descriptions

[RID](class_rid.md) **make_vrs_texture**(target_size\: [Vector2](class_vector2.md), eye_foci\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_xrvrs.md)

Generates the VRS texture based on a render `target_size` adjusted by our VRS tile size. For each eyes focal point passed in `eye_foci` a layer is created. Focal point should be in NDC.

The result will be cached, requesting a VRS texture with unchanged parameters and settings will return the cached RID.
